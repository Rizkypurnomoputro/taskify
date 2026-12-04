# 📝 Taskify — Modular To-Do App

Taskify is a simple **Vanilla JavaScript** to-do app with a modular structure (separation of concerns). Good for practising DOM manipulation, localStorage and ES modules.

## Features

- Add, edit (inline), complete and delete tasks
- Animated check mark, slide-in / slide-out transitions
- Filters: All / Active / Done, live counter, "Clear done"
- Drag & drop to reorder (desktop)
- Saved in `localStorage`
- Automatic light / dark theme, respects *reduced motion*, keyboard friendly

## Structure

```
taskify/
├── index.html
├── style.css
└── js/
    ├── app.js        # state + events
    ├── dom.js        # render list, inline edit
    ├── storage.js    # localStorage helpers
    └── dragndrop.js  # drag to reorder
```

> ES modules need a server (GitHub Pages, Live Server, `python -m http.server`) — opening `index.html` via `file://` will not load them.
