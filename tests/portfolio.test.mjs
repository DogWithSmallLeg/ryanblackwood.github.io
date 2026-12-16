import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, access, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { build } from '../scripts/build.mjs';
import { profile, project, powerTiles, cavalierAudio, roles, skillGroups } from '../data.js';
import { home, caseStudy, powerTilesProject, cavalierAudioProject, escape } from '../src/templates.js';
import { modelLibrary } from '../src/model-library.js';

test('profile and project data are complete', () => {
  assert.ok(profile.name && profile.email.includes('@'));
  assert.ok(project.gallery.length >= 1);
  assert.equal(new Set(project.gallery.map(g => g.image)).size, project.gallery.length);
  assert.ok(roles.every(r => r.company && r.title && r.dates));
  assert.ok(skillGroups.every(g => g.items.length > 0));
});
test('HTML escapes special characters', () => {
  assert.equal(escape('<a "x">&'), '&lt;a &quot;x&quot;&gt;&amp;');
});
test('pages include landmarks and interactive controls', () => {
  for (const html of [home(), caseStudy(), powerTilesProject(), cavalierAudioProject()]) {
    assert.match(html, /<html lang="en">/);
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    assert.match(html, /<main id="main">/);
    assert.match(html, /aria-label="Main navigation"/);
  }
  assert.match(home(), /id="summary"/);
  assert.match(home(), /href="assets\/files\/RyanBResume\.PDF"/);
  assert.match(powerTilesProject(), /data-gallery="powertiles"/);
  assert.equal((powerTilesProject().match(/data-photo=/g) || []).length, powerTiles.gallery.length);
  assert.match(caseStudy(), /<dialog/);
  assert.equal((caseStudy().match(/data-photo=/g) || []).length, project.gallery.length);
  assert.match(home(), /href="cavalier-audio.html"/);
  assert.equal((cavalierAudioProject().match(/data-photo=/g) || []).length, cavalierAudio.gallery.length);
});
test('build contains all local links, anchors, and image variants', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'portfolio-test-'));
  try {
    await build(temp,{includeCad:false});
    for (const page of ['index.html','project.html','powertiles.html','homelab.html','manufacturing.html','cavalier-audio.html','models.html']) {
      const html = await readFile(path.join(temp, page), 'utf8');
      for (const match of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
        const url = match[1];
        if (/^(mailto:|https?:)/.test(url)) continue;
        const [file, anchor] = url.split('#');
        if (file.startsWith('cad/')) continue;
        const target = path.join(temp, file.split('?')[0] || page);
        await access(target);
        if (anchor) {
          const content = await readFile(target, 'utf8');
          assert.ok(content.includes(`id="${anchor}"`), `Missing anchor ${url}`);
        }
      }
    }
    for (const item of [...project.gallery, ...powerTiles.gallery, ...cavalierAudio.gallery]) {
      for (const suffix of ['', '-small']) await access(path.join(temp, 'assets/images', item.image + suffix + '.webp'));
    }
    await access(path.join(temp, 'assets/images/ryan-blackwood-portrait.webp'));
    const resume = await readFile(path.join(temp, 'assets/files/RyanBResume.PDF'));
    assert.equal(resume.subarray(0, 5).toString(), '%PDF-');
  } finally { await rm(temp, { recursive: true, force: true }); }
});

test('model library includes grouped previews and original downloads', async () => {
  const manifest = JSON.parse(await readFile(new URL('../cad-manifest.json',import.meta.url),'utf8'));
  const html = modelLibrary(manifest);
  assert.equal(new Set(manifest.projects.map(p=>p.id)).size,manifest.projects.length);
  for (const model of manifest.projects) {
    assert.ok(html.includes('data-model="' + model.id + '"'));
    for (const file of Object.values(model.files)) assert.match(file,/^cad\/[A-Za-z0-9/_().-]+$/);
  }
  assert.match(html,/id="model-canvas"/);
  assert.match(html,/src="viewer.js"/);
});
