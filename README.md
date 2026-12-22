# Lumen Gallery — CodeAlpha Image Gallery

A responsive image gallery built with **HTML, CSS and JavaScript** (no frameworks, no build step)
as part of the CodeAlpha Front-End Development internship.

## Features
- **Responsive grid** that adapts from desktop to mobile
- **Category filters** — All / Nature / City / Abstract / Space (bonus)
- **Lightbox viewer** with previous/next navigation, image counter and captions
- **Keyboard support** — `←` / `→` to navigate, `Esc` to close
- **Touch swipe** navigation in the lightbox
- **Hover effects** — zoom, lift and caption reveal with smooth transitions
- **Self-contained artwork** — every "photo" is an inline SVG scene generated in
  JavaScript, so the gallery works offline and no image link can ever break
- Accessible: focus states, ARIA labels, `prefers-reduced-motion` support

## How to run
Open `index.html` in any modern browser. That's it — no server or install needed.
(Optionally serve it with `npx serve .` or VS Code Live Server.)

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure, filters, lightbox markup |
| `style.css` | Dark elegant theme, grid, animations, lightbox |
| `script.js` | SVG artwork generation, filtering, lightbox logic |

## Author
Yasmine Medhat Gouda — AI Video Creator & Front-End Developer
