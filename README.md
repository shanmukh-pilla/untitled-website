# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, contact email. Change the name here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/tree.js`: the tree on the home page, grown and drawn in the browser with three.js.
- `src/assets/img/`: still pictures of the same tree, also used when a device cannot draw 3D.
- `docs/`: the built site. In GitHub, set Pages to deploy from the `docs` folder.
- `preview/`: the same pages in one file, for private review.
