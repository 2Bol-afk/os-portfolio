# Portfolio OS — Agent Guide

Static desktop-OS portfolio. Vanilla HTML/CSS/ES-modules, no build, no deps.
Must be served over HTTP (ES modules + fetch); `file://` will not work.

## Conventions
- BEM CSS classes; theme via `--clr-*` tokens and `data-theme` on <html>.
- App content lives in `apps/*.html` fragments (content only — no <script>).
- All behavior/data lives in `js/apps.js` per-app `init()` functions.
- Add an app: add an entry to `APPS` in `js/apps.js`, a `<symbol>` in
  `assets/icons.svg` (`#icon-<id>`), and an `apps/<id>.html` fragment.

## Run
`npx http-server . -p 8123 -c-1` then open http://localhost:8123
