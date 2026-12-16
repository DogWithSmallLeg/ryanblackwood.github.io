import { parseSTL } from './viewer-geometry.js';
import { ModelRenderer } from './viewer-renderer.js';

const models = JSON.parse(document.getElementById('model-data').textContent);
const byId = new Map(models.map(m => [m.id,m]));
const $ = id => document.getElementById(id);
const canvas = $('model-canvas'), status = $('model-status');
const controls = ['model-zoom-in','model-zoom-out','model-reset','model-wire'].map($);
const choices = [...document.querySelectorAll('[data-model]')];
const filters = [...document.querySelectorAll('[data-category]')];
const groups = [...document.querySelectorAll('[data-family]')];
const labels = { BattleTiles:'Tabletop tiles', 'Car Audio':'Car audio', 'Tool Systems':'Tool organization' };
const formats = { stl:'STL mesh', freecad:'FreeCAD source', ctb:'CTB print file' };
let renderer, request, selected, category = 'all', ready = false;
try { renderer = new ModelRenderer(canvas); } catch { /* Downloads remain available. */ }

function enable(value) {
  ready = value;
  for (const control of controls) control.disabled = !value;
}
function message(text) {
  status.textContent = text;
  status.hidden = false;
}
function fileUrl(path) { return path.split('/').map(encodeURIComponent).join('/'); }
function showFiles(model) {
  const container = $('model-files');
  container.replaceChildren();
  for (const [type,path] of Object.entries(model.files)) {
    const a = document.createElement('a');
    a.className = 'model-file'; a.href = fileUrl(path); a.download = '';
    a.textContent = (formats[type] || type) + ' ↓';
    container.append(a);
  }
}
function setCategory(next) {
  category = next;
  for (const f of filters) f.setAttribute('aria-pressed',String(f.dataset.category === next));
  for (const g of groups) g.hidden = next !== 'all' && g.dataset.family !== next;
}
async function select(id, updateUrl = true) {
  const model = byId.get(id) || models[0];
  selected = model;
  request?.abort();
  request = new AbortController();
  const signal = request.signal;
  renderer?.clear();
  enable(false);
  $('model-family').textContent = labels[model.family] || model.family;
  $('model-title').textContent = model.title;
  $('model-description').textContent = model.description;
  $('model-format').textContent = model.files.stl ? 'STL preview' : 'Print file';
  $('model-stats').textContent = '';
  showFiles(model);
  for (const c of choices) c.setAttribute('aria-pressed',String(c.dataset.model === model.id));
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('model',model.id);
    history.pushState({},'',url);
  }
  if (!model.files.stl) {
    message('This print file has no STL preview. Use the download below.');
    return;
  }
  if (!renderer) {
    message('WebGL is unavailable. The original files can still be downloaded below.');
    return;
  }
  message('Loading model…');
  try {
    const response = await fetch(fileUrl(model.files.stl), {signal});
    if (!response.ok) throw new Error('Unable to load the STL.');
    const mesh = parseSTL(await response.arrayBuffer());
    if (signal.aborted) return;
    renderer.setMesh(mesh);
    renderer.setWireframe($('model-wire').getAttribute('aria-pressed') === 'true');
    const dims = mesh.dimensions.map(v => Number(v.toFixed(2))).join(' × ');
    $('model-stats').textContent = mesh.triangles.toLocaleString() + ' triangles · ' + dims + ' model units';
    status.hidden = true;
    enable(true);
  } catch (error) {
    if (!signal.aborted) message(error.message || 'Unable to display this model. Download the original below.');
  }
}
for (const c of choices) c.addEventListener('click', () => {
  if (selected?.id !== c.dataset.model) select(c.dataset.model);
});
for (const f of filters) f.addEventListener('click', () => {
  const next = f.dataset.category;
  setCategory(next);
  if (next !== 'all' && selected?.family !== next) select(models.find(m=>m.family===next).id);
});
$('model-zoom-in').addEventListener('click', () => { if (ready) { renderer.zoom(0.82); renderer.draw(); } });
$('model-zoom-out').addEventListener('click', () => { if (ready) { renderer.zoom(1.22); renderer.draw(); } });
$('model-reset').addEventListener('click', () => { if (ready) renderer.reset(); });
$('model-wire').addEventListener('click', () => {
  if (!ready) return;
  const value = $('model-wire').getAttribute('aria-pressed') !== 'true';
  $('model-wire').setAttribute('aria-pressed',String(value));
  renderer.setWireframe(value);
});
canvas.addEventListener('webglcontextlost', e => {
  e.preventDefault(); enable(false); message('The 3D renderer was interrupted. Reload the page to restore the preview.');
});
window.addEventListener('popstate', () => {
  setCategory('all');
  select(new URL(location.href).searchParams.get('model'),false);
});
enable(false);
select(new URL(location.href).searchParams.get('model'),false);
