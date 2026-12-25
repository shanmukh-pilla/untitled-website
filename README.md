# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, contact email. Change the name here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/assets/flower.js`: the hibiscus, drawn in WebGL.
- `docs/`: the built site. In GitHub, set Pages to deploy from the `docs` folder.
- `preview/`: the same pages in one file, for private review.
