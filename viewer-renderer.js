import { cross, normalize, lookAt, perspective } from './viewer-geometry.js';

const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uView;
uniform mat4 uProjection;
varying vec3 vNormal;
void main() {
  vNormal = mat3(uView) * aNormal;
  gl_Position = uProjection * uView * vec4(aPosition, 1.0);
}`;
const fragmentSource = `
precision mediump float;
varying vec3 vNormal;
uniform bool uWire;
void main() {
  if (uWire) { gl_FragColor = vec4(0.13, 0.31, 0.63, 1.0); return; }
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  float key = max(dot(n, normalize(vec3(-0.45, 0.7, 0.9))), 0.0);
  float fill = max(dot(n, normalize(vec3(0.8, 0.1, 0.35))), 0.0);
  vec3 color = vec3(0.40, 0.63, 0.88) * (0.32 + 0.65 * key + 0.20 * fill);
  gl_FragColor = vec4(color, 1.0);
}`;

function shader(gl, type, source) {
  const result = gl.createShader(type);
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
    gl.deleteShader(result);
    throw new Error('The 3D renderer could not initialize.');
  }
  return result;
}
function program(gl) {
  const vs = shader(gl, gl.VERTEX_SHADER, vertexSource);
  const fs = shader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const p = gl.createProgram();
  gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
  gl.deleteShader(vs); gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    gl.deleteProgram(p);
    throw new Error('The 3D renderer could not initialize.');
  }
  return p;
}
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export class ModelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) throw new Error('WebGL is unavailable on this device.');
    this.gl = gl;
    this.program = program(gl);
    this.locations = {
      position: gl.getAttribLocation(this.program, 'aPosition'),
      normal: gl.getAttribLocation(this.program, 'aNormal'),
      view: gl.getUniformLocation(this.program, 'uView'),
      projection: gl.getUniformLocation(this.program, 'uProjection'),
      wire: gl.getUniformLocation(this.program, 'uWire')
    };
    this.buffers = [];
    this.pointers = new Map();
    this.events = new AbortController();
    this.wireframe = false;
    this.reset();
    this.bindEvents();
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(canvas);
  }
  reset() {
    const aspect = this.canvas.clientWidth / Math.max(1,this.canvas.clientHeight);
    this.yaw = 0.85; this.pitch = 0.62;
    this.distance = 3.35 / Math.min(1,Math.max(0.4,aspect || 1));
    this.target = [0,0,0];
    this.draw();
  }
  clear() {
    for (const b of this.buffers) this.gl.deleteBuffer(b);
    this.buffers = [];
    this.mesh = null;
    this.draw();
  }
  buffer(values) {
    const gl = this.gl, b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    this.buffers.push(b);
    return b;
  }
  setMesh(mesh) {
    this.clear();
    this.mesh = { count: mesh.positions.length / 3,
      positions: this.buffer(mesh.positions), normals: this.buffer(mesh.normals) };
    this.edgeData = mesh;
    this.reset();
  }
  makeEdges() {
    if (!this.mesh || this.mesh.edges) return;
    const { positions: p, normals: n } = this.edgeData;
    const ep = new Float32Array(p.length * 2), en = new Float32Array(n.length * 2);
    const order = [0,1,1,2,2,0];
    for (let i = 0, k = 0; i < p.length; i += 9) {
      for (const v of order) for (let a = 0; a < 3; a++, k++) {
        ep[k] = p[i+v*3+a]; en[k] = n[i+v*3+a];
      }
    }
    this.mesh.edges = this.buffer(ep); this.mesh.edgeNormals = this.buffer(en);
  }
  setWireframe(value) {
    this.wireframe = value;
    if (value) this.makeEdges();
    this.draw();
  }
  basis() {
    const cp = Math.cos(this.pitch);
    const direction = [cp*Math.cos(this.yaw), cp*Math.sin(this.yaw), Math.sin(this.pitch)];
    const right = normalize(cross([0,0,1], direction));
    return { direction, right, up: cross(direction, right) };
  }
  pan(dx,dy) {
    const {right,up} = this.basis();
    const scale = 2*this.distance*Math.tan(Math.PI/8) / Math.max(1,this.canvas.clientHeight);
    this.target = this.target.map((v,i) => v + (-dx*right[i] + dy*up[i])*scale);
  }
  zoom(factor) { this.distance = clamp(this.distance*factor, 1.25, 25); }
  bindEvents() {
    const c = this.canvas, options = { signal: this.events.signal };
    c.addEventListener('contextmenu', e => e.preventDefault(), options);
    c.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.button !== 2 && e.button !== 1) return;
      this.pointers.set(e.pointerId, {x:e.clientX,y:e.clientY,pan:e.shiftKey || e.button !== 0});
      c.setPointerCapture(e.pointerId);
      c.focus({preventScroll:true});
    }, options);
    c.addEventListener('pointermove', e => {
      const prev = this.pointers.get(e.pointerId);
      if (!prev) return;
      const before = [...this.pointers.values()].map(p=>({...p}));
      const dx = e.clientX-prev.x, dy = e.clientY-prev.y;
      prev.x=e.clientX; prev.y=e.clientY;
      if (this.pointers.size === 2) {
        const after = [...this.pointers.values()];
        const distance = p => Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
        if (distance(after)>0 && distance(before)>0) this.zoom(distance(before)/distance(after));
        this.pan(dx/2,dy/2);
      } else if (prev.pan) this.pan(dx,dy);
      else {
        this.yaw -= dx*0.008;
        this.pitch = clamp(this.pitch+dy*0.008,-1.45,1.45);
      }
      this.draw();
    }, options);
    const end = e => this.pointers.delete(e.pointerId);
    c.addEventListener('pointerup', end, options);
    c.addEventListener('pointercancel', end, options);
    c.addEventListener('lostpointercapture', end, options);
    c.addEventListener('wheel', e => {
      e.preventDefault(); this.zoom(Math.exp(clamp(e.deltaY,-200,200)*0.002)); this.draw();
    }, { ...options, passive:false });
    c.addEventListener('keydown', e => {
      const actions = {
        ArrowLeft:()=>this.yaw-=0.12, ArrowRight:()=>this.yaw+=0.12,
        ArrowUp:()=>this.pitch=clamp(this.pitch+0.12,-1.45,1.45),
        ArrowDown:()=>this.pitch=clamp(this.pitch-0.12,-1.45,1.45),
        '+':()=>this.zoom(0.85), '=':()=>this.zoom(0.85), '-':()=>this.zoom(1.18),
        Home:()=>this.reset()
      };
      if (actions[e.key]) { e.preventDefault(); actions[e.key](); this.draw(); }
    }, options);
  }
  draw() {
    if (!this.gl || !this.locations || this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const gl = this.gl, c = this.canvas, l = this.locations;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1,Math.round(c.clientWidth*dpr)), h = Math.max(1,Math.round(c.clientHeight*dpr));
      if (c.width !== w || c.height !== h) { c.width=w; c.height=h; }
      gl.viewport(0,0,w,h);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!this.mesh) return;
      const {direction} = this.basis();
      const eye = this.target.map((v,i)=>v+direction[i]*this.distance);
      gl.enable(gl.DEPTH_TEST); gl.useProgram(this.program);
      gl.uniformMatrix4fv(l.view,false,lookAt(eye,this.target));
      gl.uniformMatrix4fv(l.projection,false,perspective(w/h));
      const wire = this.wireframe && this.mesh.edges;
      gl.uniform1i(l.wire,wire ? 1 : 0);
      const bind = (buffer,location) => {
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location,3,gl.FLOAT,false,0,0);
      };
      bind(wire ? this.mesh.edges : this.mesh.positions,l.position);
      bind(wire ? this.mesh.edgeNormals : this.mesh.normals,l.normal);
      gl.drawArrays(wire ? gl.LINES : gl.TRIANGLES,0,this.mesh.count*(wire ? 2 : 1));
    });
  }
  dispose() {
    this.events.abort(); this.observer.disconnect(); this.clear();
    if (this.frame) cancelAnimationFrame(this.frame);
    this.gl.deleteProgram(this.program);
  }
}
