# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, email, LinkedIn, city and clients. Change them here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/icons.mjs`: the icon family.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/tree.js`: the tree, drawn in the browser with three.js.
- `docs/`: the built site. GitHub Pages serves this folder.
- `preview/`: the same pages in one file, for private review.
