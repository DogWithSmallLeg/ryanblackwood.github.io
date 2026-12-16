import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { project, powerTiles, cavalierAudio } from '../data.js';

class Element {
  constructor() {
    this.handlers = {};
    this.attrs = {};
    this.dataset = {};
    this.children = new Map();
    this.classes = new Set();
    this.classList = {
      add: c => this.classes.add(c),
      remove: c => this.classes.delete(c),
      toggle: (c, on) => on ? this.classes.add(c) : this.classes.delete(c)
    };
  }
  querySelector(s) {
    if (!this.children.has(s)) this.children.set(s, new Element());
    return this.children.get(s);
  }
  setAttribute(k,v) { this.attrs[k] = v; }
  getAttribute(k) { return this.attrs[k]; }
  addEventListener(k,fn) { (this.handlers[k] ||= []).push(fn); }
  fire(k, event = {}) { for (const fn of this.handlers[k] || []) fn(event); }
  showModal() { this.open = true; }
  close() { this.open = false; this.fire('close'); }
  focus() { this.focused = true; }
}
test('menu and photo viewer respond to user controls', async () => {
  const document = new Element();
  document.body = new Element();
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const dialog = document.querySelector('.lightbox');
  const buttons = project.gallery.map((_,i) => {
    const el = new Element(); el.dataset.photo = String(i); return el;
  });
  document.querySelectorAll = () => buttons;
  const window = new Element(); window.innerWidth = 390;
  const source = (await readFile(new URL('../app.js', import.meta.url),'utf8'))
    .replace("import { project, powerTiles, cavalierAudio } from './data.js';", '');
  vm.runInNewContext(source, { document, window, project, powerTiles, cavalierAudio });
  toggle.fire('click');
  assert.equal(toggle.getAttribute('aria-expanded'),'true');
  assert.ok(nav.classes.has('open'));
  document.fire('keydown',{key:'Escape'});
  assert.equal(toggle.getAttribute('aria-expanded'),'false');
  let prevented = false;
  buttons[0].fire('click',{preventDefault(){ prevented = true; }});
  assert.ok(prevented && dialog.open && document.body.classes.has('modal-open'));
  dialog.querySelector('.photo-prev').fire('click');
  assert.equal(dialog.querySelector('.photo-count').textContent, `${project.gallery.length} / ${project.gallery.length}`);
  dialog.fire('keydown',{key:'ArrowRight',preventDefault(){}});
  assert.equal(dialog.querySelector('.photo-count').textContent, `1 / ${project.gallery.length}`);
  dialog.querySelector('.lightbox-close').fire('click');
  assert.ok(!dialog.open && !document.body.classes.has('modal-open') && buttons[0].focused);
});

test('PowerTiles viewer uses its own gallery', async () => {
  const document = new Element();
  document.body = new Element();
  const dialog = document.querySelector('.lightbox');
  dialog.dataset.gallery = 'powertiles';
  const buttons = powerTiles.gallery.map((_,i) => {
    const el = new Element(); el.dataset.photo = String(i); return el;
  });
  document.querySelectorAll = () => buttons;
  const window = new Element();
  const source = (await readFile(new URL('../app.js', import.meta.url),'utf8'))
    .replace("import { project, powerTiles, cavalierAudio } from './data.js';", '');
  vm.runInNewContext(source, { document, window, project, powerTiles, cavalierAudio });
  buttons[4].fire('click',{preventDefault(){}});
  assert.equal(dialog.querySelector('.lightbox-photo').src,'assets/images/powertiles-workstation.webp');
  dialog.querySelector('.photo-next').fire('click');
  assert.equal(dialog.querySelector('.photo-count').textContent,'1 / 5');
  assert.equal(dialog.querySelector('.lightbox-caption strong').textContent,'Prototype frame');
});

test('Cavalier viewer uses its own gallery', async () => {
  const document = new Element();
  document.body = new Element();
  const dialog = document.querySelector('.lightbox');
  dialog.dataset.gallery = 'cavalier';
  const button = new Element();
  button.dataset.photo = '0';
  document.querySelectorAll = () => [button];
  const window = new Element();
  const source = (await readFile(new URL('../app.js', import.meta.url),'utf8'))
    .replace("import { project, powerTiles, cavalierAudio } from './data.js';", '');
  vm.runInNewContext(source, { document, window, project, powerTiles, cavalierAudio });
  button.fire('click',{preventDefault(){}});
  assert.equal(dialog.querySelector('.lightbox-photo').src,'assets/images/cavalier-measurement.webp');
  dialog.querySelector('.photo-prev').fire('click');
  assert.equal(dialog.querySelector('.photo-count').textContent,'6 / 6');
  assert.equal(dialog.querySelector('.lightbox-caption strong').textContent,'Tweeter pair');
});
