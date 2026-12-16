import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { home, caseStudy, technicalProject, powerTilesProject, cavalierAudioProject } from '../src/templates.js';
import { modelLibrary } from '../src/model-library.js';

export const root = fileURLToPath(new URL('../', import.meta.url));
export async function build(destination = root, { includeCad = true } = {}) {
  await mkdir(destination, { recursive: true });
  if (path.resolve(destination) !== path.resolve(root)) {
    const entries = ['assets','app.js','data.js','styles.css','favicon.svg','viewer.js','viewer-geometry.js','viewer-renderer.js','cad-manifest.json'];
    if (includeCad) entries.push('cad');
    for (const entry of entries) {
      await cp(path.join(root, entry), path.join(destination, entry), { recursive: true });
    }
  }
  const manifest = JSON.parse(await readFile(path.join(root,'cad-manifest.json'),'utf8'));
  await Promise.all([
    writeFile(path.join(destination, 'index.html'), home()),
    writeFile(path.join(destination, 'project.html'), caseStudy()),
    writeFile(path.join(destination, 'powertiles.html'), powerTilesProject()),
    writeFile(path.join(destination, 'cavalier-audio.html'), cavalierAudioProject()),
    writeFile(path.join(destination, 'models.html'), modelLibrary(manifest)),
    writeFile(path.join(destination, 'homelab.html'), technicalProject('homelab')),
    writeFile(path.join(destination, 'manufacturing.html'), technicalProject('manufacturing')),
    writeFile(path.join(destination, '.nojekyll'), '')
  ]);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await build();
  console.log('Generated portfolio pages in the repository root.');
}
