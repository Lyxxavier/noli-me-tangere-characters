# Noli Me Tangere Interactive Character Book

A static, single-page 3D storybook with a bilingual introduction, 14 character spreads, and a closing Marxist analysis of José Rizal's *Noli Me Tangere*.

Open `index.html` in a modern browser. Use the TAGALOG / ENGLISH switch to change the book text and navigation language. Page turns work with clicks, arrow keys, swipe gestures, and progress dots. The app uses inline CSS and JavaScript and loads Tailwind CSS and fonts from external CDNs.

## Assets and texture

The desk and night scenes use their image backgrounds, and paper pages use `paper_texture.jpg` under a parchment veil. CSS grain and repeating texture patterns have been removed. The hardcover uses `Noli_Me_Tangere_FrontCover.png` and `Noli_Me_Tangere_BackCover.png` from `assets/textures/`; the artwork scales proportionally to fit the cover on each screen size. The book keeps a reduced tilt for a more direct reading view.

Character portraits are centered 10:16 cards that flip between front and back artwork. Each character's images live in `assets/characters/<slug>/` as `front.webp` and `back.webp` for animated art or `front.png` and `back.png` for transparent PNGs. Missing images show a built-in silhouette. See `assets/characters/README.md` for the current folder layout.

The opening spread uses the concise Tagalog and English summary in `assets/characters/noli_me_t_ngere_summary.md` and includes a navigation guide. The summary is justified, while the guide is left-aligned; both pages share the same margins. On each character spread, flipping the portrait switches the facing page between that character's short bio and bilingual fate. Themes and a quote remain visible in either state. The 14 fate summaries are documented in `assets/characters/noli_me_t_ngere_character_analysis.md`.

## Content

Each character page includes a role, a bio or fate, themes, and a bilingual quote with its chapter reference. The full Marxist analysis is available in both languages on the closing page and uses justified text.
