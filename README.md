# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, email, LinkedIn, city and clients. Change them here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/icons.mjs`: the icon family.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/tree.js`: the tree, drawn in the browser with three.js.
- `src/art.mjs`: the logo and its construction drawing, the HomeCanvas logo and the product pictures.
- `src/assets/logo/`: the logo as transparent SVG files, and all of them in one zip.
- `src/assets/img/sky/`: the space, sunrise, day and Vizag pictures, rendered for this site.
- `src/assets/site.js`: menus, the opening, the story and the guide ("How can we help?"). The story and guide words are in `src/pages.mjs`.
- `src/assets/audio/`: music and narration. The voice is computer-made (Kokoro, Apache 2.0). If the story words change, record the line again.
- `src/assets/demo.js`, `calc.js`: the sample apartment, the tablet concept and the free tools.
- `src/assets/img/hc/`: pictures of HomeCanvas, taken from its sample home.
- `docs/`: the built site. GitHub Pages serves this folder.
- `preview/`: the same pages in one file, for private review.
