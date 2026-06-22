import { initTheme } from './theme.js';
import { startClock } from './clock.js';
import { APPS } from './apps.js';
import { openApp } from './window-manager.js';

function makeIcon(app, base) {
  const btn = document.createElement('button');
  btn.className = base;
  btn.dataset.app = app.id;
  btn.setAttribute('aria-label', app.name);
  btn.innerHTML =
    `<span class="${base}__tile">` +
      `<svg class="${base}__glyph" aria-hidden="true"><use href="assets/icons.svg#icon-${app.id}"></use></svg>` +
    `</span>` +
    `<span class="${base}__label">${app.name}</span>`;
  btn.addEventListener('click', () => openApp(app.id));
  return btn;
}

function renderIcons() {
  const desktop = document.getElementById('desktopIcons');
  const dock = document.getElementById('dock');
  APPS.forEach(app => {
    desktop.appendChild(makeIcon(app, 'desktop-icon'));
    dock.appendChild(makeIcon(app, 'dock-icon'));
  });
}

function boot() {
  const bootEl = document.getElementById('boot');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = () => { bootEl.classList.add('boot--done'); setTimeout(() => bootEl.remove(), 600); };
  reduce ? reveal() : setTimeout(reveal, 1500);
}

initTheme();
startClock();
renderIcons();
boot();
