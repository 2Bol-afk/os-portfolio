# Portfolio OS

A macOS-style desktop reimagining of Roel Sadiang-abay's portfolio. Click app
icons to open draggable windows for About, Skills, Projects, Experience, and
Contact.

## Run locally
This site uses ES modules and `fetch()`, so it must be served over HTTP (not
opened as a `file://` path):

    npx http-server . -p 8123 -c-1
    # or
    python -m http.server 8123

Then open http://localhost:8123

## Structure
- `index.html` — desktop shell (boot, menu bar, desktop, dock, window layer)
- `css/` — tokens, desktop, window, app-content styles
- `js/` — main, theme, clock, window-manager, apps (registry + per-app logic)
- `apps/` — per-app HTML content fragments (fetched on open)
- `assets/icons.svg` — SVG icon sprite
