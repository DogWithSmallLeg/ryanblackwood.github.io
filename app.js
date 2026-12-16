import { project, powerTiles, cavalierAudio } from './data.js';

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
function closeMenu() {
  toggle?.setAttribute('aria-expanded','false');
  toggle?.setAttribute('aria-label','Open navigation');
  nav?.classList.remove('open');
}
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
});
nav?.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth > 800) closeMenu(); });

const dialog = document.querySelector('.lightbox');
if (dialog) {
  const gallery = ({ powertiles: powerTiles.gallery, cavalier: cavalierAudio.gallery })[dialog.dataset.gallery] || project.gallery;
  let index = 0;
  let opener;
  const photo = dialog.querySelector('.lightbox-photo');
  function showPhoto(next) {
    index = (next + gallery.length) % gallery.length;
    const item = gallery[index];
    photo.src = `assets/images/${item.image}.webp`;
    photo.alt = item.detail;
    dialog.querySelector('.photo-count').textContent = `${index+1} / ${gallery.length}`;
    dialog.querySelector('.lightbox-caption strong').textContent = item.title;
    dialog.querySelector('.lightbox-caption p').textContent = item.detail;
  }
  document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = button;
    showPhoto(Number(button.dataset.photo));
    dialog.showModal();
    document.body.classList.add('modal-open');
  }));
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.photo-prev').addEventListener('click', () => showPhoto(index-1));
  dialog.querySelector('.photo-next').addEventListener('click', () => showPhoto(index+1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    opener?.focus();
  });
}
