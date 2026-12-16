import { layout, escape as e } from './templates.js';

const categories = { BattleTiles: 'Tabletop tiles', 'Car Audio': 'Car audio', 'Tool Systems': 'Tool organization' };
const formats = { stl: 'STL mesh', freecad: 'FreeCAD source', ctb: 'CTB print file' };
const fileUrl = path => path.split('/').map(encodeURIComponent).join('/');

export function modelLibrary(manifest) {
  const models = manifest.projects;
  const families = [...new Set(models.map(m => m.family))];
  const first = models[0];
  const files = model => Object.entries(model.files).map(([type,path]) =>
    `<a class="model-file" href="${e(fileUrl(path))}" download>${e(formats[type] || type)} <span aria-hidden="true">↓</span></a>`).join('');
  const groups = families.map(family => `<div class="model-group" data-family="${e(family)}">
    <h3>${e(categories[family] || family)}</h3>
    ${models.filter(m => m.family === family).map(m => `<button type="button" class="model-choice" data-model="${e(m.id)}" aria-pressed="${m.id === first.id}">
      <strong>${e(m.title)}</strong><span>${e(m.files.stl ? 'Interactive mesh' : 'Print file')}</span></button>`).join('')}
  </div>`).join('');
  return layout('3D Model Library | Ryan Blackwood','Explore the portfolio’s CAD models and manufacturing files.',`
    <section class="case-hero"><div class="wrap"><a class="back-link" href="index.html#projects">← Selected work</a>
      <div class="eyebrow"><span></span>CAD collection</div><h1>3D model library</h1>
      <p>Browse project files, inspect mesh geometry, and download the original CAD or print files.</p></div></section>
    <div class="wrap model-library">
      <aside class="model-sidebar" aria-label="Model catalog"><h2>Collection</h2>
        <div class="model-filters" aria-label="Filter models">
          <button type="button" data-category="all" aria-pressed="true">All</button>
          ${families.map(f => `<button type="button" data-category="${e(f)}" aria-pressed="false">${e(categories[f] || f)}</button>`).join('')}
        </div>${groups}
      </aside>
      <section class="model-workspace" aria-label="Model viewer">
        <div class="model-heading"><div><div class="category" id="model-family">${e(categories[first.family] || first.family)}</div>
          <h2 id="model-title">${e(first.title)}</h2></div><span class="model-badge" id="model-format">STL preview</span></div>
        <div class="model-stage">
          <canvas id="model-canvas" tabindex="0" aria-label="Interactive 3D model. Use arrow keys to orbit, plus or minus to zoom, and Home to reset."></canvas>
          <div id="model-status" class="model-status" role="status">Loading model…</div>
        </div>
        <div class="model-controls" aria-label="Viewer controls">
          <button type="button" id="model-zoom-in" aria-label="Zoom in">+</button>
          <button type="button" id="model-zoom-out" aria-label="Zoom out">−</button>
          <button type="button" id="model-reset">Reset view</button>
          <button type="button" id="model-wire" aria-pressed="false">Wireframe</button>
        </div>
        <p class="model-help">Drag to orbit · Scroll or pinch to zoom · Shift-drag or right-drag to pan. Focus the viewer for keyboard controls.</p>
        <div class="model-details"><h3>Model details</h3><p id="model-description">${e(first.description)}</p>
          <p class="model-stats" id="model-stats" aria-live="polite"></p>
          <h3>Files</h3><div class="model-files" id="model-files">${files(first)}</div>
          <p class="model-help">STL previews use the file’s native coordinates. FreeCAD and CTB files are available as downloads.</p>
        </div>
      </section>
      <noscript><p>Enable JavaScript for the interactive viewer. Download files directly from the catalog below.</p>
        ${models.map(m => `<p><strong>${e(m.title)}</strong> ${files(m)}</p>`).join('')}</noscript>
    </div>
    <script type="application/json" id="model-data">${JSON.stringify(models).replace(/</g,'\\u003c')}</script>
    <script type="module" src="viewer.js"></script>`);
}
