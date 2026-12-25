# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, email, LinkedIn, city and clients. Change them here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/icons.mjs`: the icon family.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/tree.js`: the tree, drawn in the browser with three.js.
- `src/art.mjs`: the logo's construction drawing, the HomeCanvas logo and the Vizag line drawing.
- `src/assets/logo/`: the logo as transparent SVG files, and all of them in one zip.
- `src/assets/story.js`: the sky and clouds for the story on the home page. The timing is in `site.js`, the words in `src/pages.mjs`.
- `src/assets/audio/`: music and narration. The voice is computer-made (Kokoro, Apache 2.0). If the story words change, record the line again.
- `src/assets/demo.js`, `calc.js`: the sample apartment, the tablet concept and the free tools.
- `src/assets/img/hc/`: pictures of HomeCanvas, taken from its sample home.
- `docs/`: the built site. GitHub Pages serves this folder.
- `preview/`: the same pages in one file, for private review.
