# Milestone 3: A small task list

A simple HTML, CSS, and JavaScript task list app that lets users add nonblank tasks, delete individual tasks, and keep tasks saved across page refreshes using `localStorage`.

## Files
- [index.html](index.html) — Semantic form, accessible status message (`role="status"`), and task list container.
- [style.css](style.css) — Clean, responsive styling with spacing between task text and the Delete button.
- [app.js](app.js) — Task creation, blank-input validation, deletion, safe `textContent` rendering, and `localStorage` persistence (`practice-tasks`).
- [PASS-CHECKLIST.md](PASS-CHECKLIST.md) — Verified checklist for all required checks.

## How to run
Open `index.html` in a browser (or serve this folder with a local server such as `python -m http.server`).

## Test note

### Ordinary case
- Added `Buy groceries` via the form → task appeared in the list, `"Task added."` displayed in `#message`, input cleared and refocused, and the task was stored in `localStorage` under `practice-tasks`.
- Refreshed/reloaded the app state from `localStorage` → `Buy groceries` returned automatically.
- Clicked **Delete** on `Buy groceries` → task was removed immediately, `"Task deleted."` displayed, and refreshing confirmed the deletion persisted.

### Boundary / failure cases
- Submitted blank/whitespace-only text (`"   "`) → rejected with `"Please enter a task."` shown in error styling, and no blank task was added.
- Added HTML-like text (`<b>Check HTML escaping</b>`) → rendered literally via `textContent` (not injected as HTML).
- Loaded malformed JSON (`{not-json`) from `localStorage` → safely ignored via `try/catch` and rendered the empty-state prompt (`No tasks yet. Add one above.`).

## What I changed
- Formatted and cleaned up `index.html`, `style.css`, and `app.js` from the minified starter files.
- Connected the form submit handler to trim input, reject blank text with a status message, add valid tasks, call `save()`, call `render()`, and reset/refocus the input.
- Added a **Delete** button for each task with an accessible `aria-label` that splices the item out of `tasks`, saves, re-renders, and reports `"Task deleted."`.
- Added an empty-state list item and `try/catch` handling around both loading and saving `localStorage`.
- Improved responsive layout and visual hierarchy in `style.css`.

## One thing I learned
Using `textContent` instead of `innerHTML` prevents accidental HTML injection when rendering user input, and wrapping `localStorage` reads/writes in `try/catch` keeps the app from breaking if stored data is malformed or unavailable.
