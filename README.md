# Company website

Static site, no dependencies. Edit, then run `node build.mjs`.

- `site.config.mjs`: company name, live address, email, LinkedIn, city and clients. Change them here and every page updates.
- `src/pages.mjs`: all words, services, industries and use cases.
- `src/icons.mjs`: the icon family.
- `src/assets/style.css`: design tokens at the top, then components.
- `src/art.mjs`: the logo and its construction drawing, the HomeCanvas logo and the Vizag line drawing.
- `src/assets/logo/`: the logo as transparent SVG files, and all of them in one zip.
- `src/assets/site.js`: menus, the opening, the story and the guide ("How can we help?"). The story and guide words are in `src/pages.mjs`.
- `src/assets/lines.js`: the animated outline drawings (apartment, building, logo) used on product pages, closing blocks and in the opening.
- `src/assets/demo.js`, `calc.js`: the HomeCanvas live demo and the free tools.
- `docs/`: the built site. GitHub Pages serves this folder.
- `preview/`: the same pages in one file, for private review.

- `src/assets/flow.js`: icon scenes in outlines, on the AI agents card and in the company video.
- `tools/film.html`, `tools/film.mjs`: the company video. `node tools/film.mjs` draws it again after a change.
- `src/assets/town.js`: the 3D town in outline on the home page and in the video (three.js).

## Guided presentation
The text of each page is in `src/tour.mjs`. After a change, run `python tools/tour.py <folder with the Kokoro voice model>` to record the changed clips, then `node build.mjs`.
