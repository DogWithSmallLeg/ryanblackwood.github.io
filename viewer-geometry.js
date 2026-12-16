// STL has no unit metadata. Bounds are reported in the file's native units.
const MAX_TRIANGLES = 500000;
export function parseSTL(buffer) {
  if (!(buffer instanceof ArrayBuffer) || buffer.byteLength < 15) throw new Error('Invalid STL file.');
  const view = new DataView(buffer);
  const count = buffer.byteLength >= 84 ? view.getUint32(80, true) : 0;
  let raw;
  if (count > 0 && count <= MAX_TRIANGLES && 84 + count * 50 <= buffer.byteLength) {
    raw = new Float32Array(count * 9);
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 9; j++) raw[i * 9 + j] = view.getFloat32(84 + i * 50 + 12 + j * 4, true);
    }
  } else {
    const text = new TextDecoder().decode(buffer);
    const values = [];
    const vertex = /\bvertex\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)/gi;
    for (const match of text.matchAll(vertex)) {
      if (values.length >= MAX_TRIANGLES * 9) throw new Error('STL exceeds the preview limit.');
      values.push(Number(match[1]), Number(match[2]), Number(match[3]));
    }
    if (!values.length || values.length % 9) throw new Error('Invalid or unsupported STL file.');
    raw = Float32Array.from(values);
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < raw.length; i++) {
    if (!Number.isFinite(raw[i])) throw new Error('STL contains invalid coordinates.');
    const axis = i % 3;
    min[axis] = Math.min(min[axis], raw[i]);
    max[axis] = Math.max(max[axis], raw[i]);
  }
  const center = min.map((v, i) => (v + max[i]) / 2);
  let radius = 0;
  for (let i = 0; i < raw.length; i += 3) {
    radius = Math.max(radius, Math.hypot(raw[i] - center[0], raw[i+1] - center[1], raw[i+2] - center[2]));
  }
  if (!Number.isFinite(radius) || radius <= 0) throw new Error('STL has no usable dimensions.');
  const positions = new Float32Array(raw.length), normals = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i++) positions[i] = (raw[i] - center[i % 3]) / radius;
  for (let i = 0; i < positions.length; i += 9) {
    const ax = positions[i+3]-positions[i], ay = positions[i+4]-positions[i+1], az = positions[i+5]-positions[i+2];
    const bx = positions[i+6]-positions[i], by = positions[i+7]-positions[i+1], bz = positions[i+8]-positions[i+2];
    const x = ay*bz-az*by, y = az*bx-ax*bz, z = ax*by-ay*bx;
    const length = Math.hypot(x,y,z) || 1;
    for (let j = 0; j < 9; j += 3) {
      normals[i+j] = x/length; normals[i+j+1] = y/length; normals[i+j+2] = z/length;
    }
  }
  return { positions, normals, triangles: raw.length / 9, dimensions: max.map((v,i) => v-min[i]) };
}

export function cross(a,b) {
  return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
}
export function normalize(a) {
  const n = Math.hypot(...a) || 1;
  return a.map(v => v/n);
}
export function dot(a,b) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
export function lookAt(eye, target, up = [0,0,1]) {
  const z = normalize(eye.map((v,i) => v-target[i]));
  const x = normalize(cross(up,z)), y = cross(z,x);
  return new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0,
    -dot(x,eye),-dot(y,eye),-dot(z,eye),1]);
}
export function perspective(aspect, fov = Math.PI/4, near = 0.05, far = 100) {
  const f = 1 / Math.tan(fov/2), d = 1/(near-far);
  return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*d,-1, 0,0,2*far*near*d,0]);
}
