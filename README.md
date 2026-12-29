# Noli Me Tangere Interactive Character Book

A static, single-page 3D storybook with 14 character spreads and a closing Marxist analysis of José Rizal's *Noli Me Tangere*.

Open `index.html` in a modern browser. Use the FILIPINO / ENGLISH switch to change the book text and navigation language. Page turns work with clicks, arrow keys, swipe gestures, and progress dots. The app uses inline CSS and JavaScript and loads Tailwind CSS and fonts from external CDNs.

## Assets and texture

The desk background uses `assets/textures/background.jpg` and fades to `assets/textures/background-night.png` while an active portrait is flipped. Paper pages use `assets/textures/paper_texture.jpg` under a light parchment veil. The hardcover uses `Noli_Me_Tangere_FrontCover.png` and `Noli_Me_Tangere_BackCover.png` from `assets/textures/`. The book keeps a reduced tilt for a more direct reading view.

Character portraits are centered 10:16 cards that flip between front and back artwork. Each character's images live in `assets/characters/<slug>/` as `front.webp` and `back.webp` for animated art or `front.png` and `back.png` for transparent PNGs. Missing images show a built-in silhouette. See `assets/characters/README.md` for the current folder layout.

## Content

Each character page includes a role, bilingual summary, themes, and the famous line and chapter reference supplied in the character analysis document. The final Marxist analysis is available in both languages and uses justified text.
