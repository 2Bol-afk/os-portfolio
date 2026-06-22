import { APPS } from './apps.js';

const open = new Map();    // id -> windowEl
const cache = new Map();   // id -> fragment HTML string
let z = 10;
let cascade = 0;

function focus(win) {
  win.style.zIndex = String(++z);
  document.getElementById('activeApp').textContent = win.dataset.appName;
}

function enableDrag(win, handle) {
  if (!matchMedia('(min-width: 768px)').matches) return;   // no drag on mobile
  let sx, sy, ox, oy;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.window__light')) return;
    focus(win);
    sx = e.clientX; sy = e.clientY;
    ox = win.offsetLeft; oy = win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const move = (ev) => {
      win.style.left = ox + (ev.clientX - sx) + 'px';
      win.style.top  = oy + (ev.clientY - sy) + 'px';
    };
    const up = (ev) => {
      handle.releasePointerCapture(ev.pointerId);
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
  });
}

function createWindow(app) {
  const win = document.createElement('section');
  win.className = 'window';
  win.dataset.app = app.id;
  win.dataset.appName = app.name;
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', app.name);
  const offset = 28 * (cascade++ % 6);
  win.style.left = (90 + offset) + 'px';
  win.style.top = (24 + offset) + 'px';
  win.innerHTML =
    `<header class="window__bar">` +
      `<div class="window__lights">` +
        `<button class="window__light window__light--red" aria-label="Close ${app.name}"></button>` +
        `<span class="window__light window__light--yellow"></span>` +
        `<span class="window__light window__light--green"></span>` +
      `</div>` +
      `<span class="window__title">${app.name}</span>` +
      `<span class="window__title-spacer"></span>` +
    `</header>` +
    `<div class="window__body"><p>Loading…</p></div>`;
  win.addEventListener('pointerdown', () => focus(win));
  win.querySelector('.window__light--red').addEventListener('click', () => closeApp(app.id));
  enableDrag(win, win.querySelector('.window__bar'));
  return win;
}

export function closeApp(id) {
  const win = open.get(id);
  if (!win) return;
  win.remove();
  open.delete(id);
  if (open.size === 0) document.getElementById('activeApp').textContent = 'Finder';
}

export async function openApp(id) {
  const app = APPS.find(a => a.id === id);
  if (!app) return;
  if (open.has(id)) { focus(open.get(id)); return; }

  const win = createWindow(app);
  document.getElementById('windows').appendChild(win);
  open.set(id, win);
  focus(win);

  const body = win.querySelector('.window__body');
  try {
    let frag = cache.get(id);
    if (frag == null) {
      const res = await fetch(app.fragment);
      if (!res.ok) throw new Error(res.status);
      frag = await res.text();
      cache.set(id, frag);
    }
    body.innerHTML = frag;
    if (app.init) app.init(body);
  } catch {
    body.innerHTML = `<p style="color:var(--clr-text-secondary)">Content for ${app.name} not available yet.</p>`;
  }
}
