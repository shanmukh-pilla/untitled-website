# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, email, LinkedIn, city and clients. Change them here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/icons.mjs`: the icon family and the muggu pattern.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/grove.js`: the tree and its world on the home page, drawn in the browser with three.js.
- `src/assets/coast.js`: the Vizag coast on the About page and in the footer.
- `src/assets/audio/`: music and narration. The voice is computer-made (Kokoro, Apache 2.0). If the story words change, record it again.
- `docs/`: the built site. GitHub Pages serves this folder.
- `preview/`: the same pages in one file, for private review.
