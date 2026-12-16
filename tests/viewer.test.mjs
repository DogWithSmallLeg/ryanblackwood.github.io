import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseSTL, lookAt, perspective } from '../viewer-geometry.js';
import { ModelRenderer } from '../viewer-renderer.js';

const arrayBuffer = bytes => bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
test('all catalogued STL meshes parse with finite bounds and normals', async () => {
  const catalog = JSON.parse(await readFile(new URL('../cad-manifest.json',import.meta.url),'utf8'));
  const meshes = catalog.projects.filter(p=>p.files.stl);
  assert.equal(meshes.length,8);
  for (const p of meshes) {
    const bytes = await readFile(new URL('../'+p.files.stl,import.meta.url));
    const mesh = parseSTL(arrayBuffer(bytes));
    assert.ok(mesh.triangles > 0,p.id);
    assert.equal(mesh.positions.length,mesh.triangles*9);
    assert.ok(mesh.dimensions.every(v=>Number.isFinite(v) && v>=0));
    assert.ok(mesh.normals.every(Number.isFinite));
  }
});
test('ASCII STL and invalid inputs', () => {
  const ascii = new TextEncoder().encode('solid test facet normal 0 0 1 outer loop vertex 0 0 0 vertex 1 0 0 vertex 0 1 0 endloop endfacet endsolid');
  const mesh = parseSTL(ascii.buffer);
  assert.equal(mesh.triangles,1);
  assert.deepEqual(mesh.dimensions,[1,1,0]);
  assert.throws(()=>parseSTL(new TextEncoder().encode('not a valid STL').buffer));
  assert.throws(()=>parseSTL(new TextEncoder().encode('solid x vertex NaN 0 0 vertex 1 0 0 vertex 0 1 0').buffer));
});
test('camera matrices contain finite values', () => {
  assert.ok([...lookAt([3,2,1],[0,0,0])].every(Number.isFinite));
  assert.ok([...perspective(1.6)].every(Number.isFinite));
});

test('viewer supports orbit, pan, zoom, reset, and wireframe', () => {
  const original = Object.fromEntries(['window','ResizeObserver','requestAnimationFrame','cancelAnimationFrame'].map(k=>[k,globalThis[k]]));
  const frames = new Map(); let next = 0, draws = [];
  globalThis.window = {devicePixelRatio:1};
  globalThis.ResizeObserver = class { observe() {} disconnect() {} };
  globalThis.requestAnimationFrame = fn => { frames.set(++next,fn); return next; };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  const gl = new Proxy({
    createShader:()=>({}), createProgram:()=>({}), createBuffer:()=>({}),
    getShaderParameter:()=>true, getProgramParameter:()=>true,
    getAttribLocation:(_,name)=>name==='aPosition'?0:1, getUniformLocation:()=>({}),
    drawArrays:(...args)=>draws.push(args), LINES:1, TRIANGLES:4
  },{get:(obj,key)=>key in obj?obj[key]:()=>{}});
  const events = {};
  const canvas = {clientWidth:800,clientHeight:500, getContext:()=>gl,
    addEventListener:(name,fn)=>events[name]=fn, setPointerCapture(){}, focus(){}};
  const flush = () => { const pending = [...frames.values()]; frames.clear(); pending.forEach(fn=>fn()); };
  try {
    const r = new ModelRenderer(canvas);
    const mesh = parseSTL(new TextEncoder().encode('solid x vertex 0 0 0 vertex 1 0 0 vertex 0 1 0').buffer);
    r.setMesh(mesh); flush();
    assert.equal(draws.at(-1)[0],4);
    const yaw = r.yaw;
    events.pointerdown({button:0,pointerId:1,clientX:10,clientY:10});
    events.pointermove({pointerId:1,clientX:30,clientY:10});
    events.pointerup({pointerId:1});
    assert.notEqual(r.yaw,yaw);
    events.pointerdown({button:2,pointerId:2,clientX:10,clientY:10});
    events.pointermove({pointerId:2,clientX:30,clientY:20});
    events.pointerup({pointerId:2});
    assert.ok(r.target.some(v=>v!==0));
    const distance = r.distance;
    events.wheel({deltaY:-100,preventDefault(){}});
    assert.ok(r.distance<distance);
    r.setWireframe(true); flush();
    assert.deepEqual(draws.at(-1),[1,0,6]);
    r.reset(); assert.deepEqual(r.target,[0,0,0]); assert.equal(r.yaw,yaw);
    r.dispose();
  } finally {
    for (const [key,value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[key]; else globalThis[key]=value;
    }
  }
});
