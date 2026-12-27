# Portfolio — Menna Allah Muhammad Abd Alhamed

Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no dependencies except one
Google font (Inter + JetBrains Mono) that degrades to system fonts if it never loads.

## Files

```
index.html    every section, plus commented slots for the two missing screenshots and the Roman numeral demo
styles.css    all styling, light and dark themes, mobile first
script.js     theme toggle, mobile menu, scroll reveal, active nav, copy-email button
assets/       favicon.svg
```

## Run it

Open `index.html` in a browser. That is all: no server and no build step are needed.

## Deploy to GitHub Pages

1. Create a repository, e.g. `portfolio`.
2. Put the contents of this folder at the repository root (so `index.html` is at the top level, not
   inside a subfolder).
3. Push to the `main` branch.
4. Repository Settings → Pages → Source: "Deploy from a branch", Branch: `main`, Folder: `/ (root)`.
5. The site appears at `https://<username>.github.io/portfolio/` within a minute or two.

All paths are relative (`styles.css`, `script.js`, `assets/favicon.svg`), so it also works from a
subfolder or a custom domain without changes.

## Add a project screenshot or a live demo later

Each card links out already: the ice cream shop, the documentation, survey and tribute pages, and
the passenger counter go to their live pages, and the portfolio card goes to its source on GitHub.
The Roman numeral converter has no published demo yet, so its card keeps a commented demo slot.
Two cards also keep a commented screenshot slot:

- **Screenshot slot**: save the image in `assets/`, then replace the `<div class="viz viz-…">` block
  with the `<img …>` line given in the comment, and remove `aria-hidden="true"` from the surrounding
  `<div class="card-media">` so the alt text is announced. The CSS already crops any image to the
  card's 16:10 frame.
- **Live demo slot**: uncomment the `<a class="card-demo" …>` line and set the URL. Only the Roman
  numeral converter still needs one.

## Accessibility notes

Semantic landmarks, one `h1`, skip link, visible 3px focus rings, labelled buttons, alt text on
images, `aria-live` feedback for the copy button, 44px-ish tap targets, `prefers-reduced-motion`
respected, and text contrast of at least 4.5:1 in both themes. With JavaScript off, the page still
renders fully: the reveal animation is the only thing that depends on it.
