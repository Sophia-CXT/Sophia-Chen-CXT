# Sophia Chen – personal website

A plain HTML/CSS/JS site with no build step, ready for GitHub Pages.

```
index.html              all page content
assets/style.css        styles
assets/script.js        sidebar scroll-spy, parallax, reveal + count-up animations
assets/creds/, assets/projects/  credential and project images
.nojekyll               tells GitHub Pages to serve files as-is
```

## Editing
- Content lives in `index.html`. Each section is marked with a comment (`<!-- EXPERIENCE -->`, etc.).
- Yellow dashed boxes (`class="todo"` / `todo-card`) are placeholders. Fill them in, then delete those elements.
- Preview locally: open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Publishing on GitHub Pages
This site lives in `Sophia-CXT/Sophia-Chen-CXT`.

1. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / (root)** → Save.
2. After a minute or two the site is live at `https://sophia-cxt.github.io/Sophia-Chen-CXT/`.
3. Optional: renaming the repo to `Sophia-CXT.github.io` makes the address `https://sophia-cxt.github.io`. A custom domain can be added on the same Pages settings screen.
