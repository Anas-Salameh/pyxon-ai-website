# PYXON.AI

The website of PYXON AI Labs. **Research that ships.**

The sister site of pyxon.com. PYXON.com tells the platform and solutions story; PYXON.AI shows the research, models and open tools behind it. Both use the same light loom style: cream rooms, light oak and one silk ribbon.

## The violet rule

Violet (`#5B3A9E`) marks research in the Labs. Royal blue (`#144799`) marks product on PYXON.com. Wherever the two meet, the thread runs from violet to blue. Keep violet to small accents.

## Run it locally

No build step and no server code. Serve the folder with any static server:

```
python -m http.server 8080
```

Then open http://localhost:8080. Any static host works: GitHub Pages, Azure Static Web Apps, Netlify, S3 and CloudFront, IIS.

## Structure

| Path | What it holds |
|---|---|
| `index.html` | Page shell: header with the PYXON.com / PYXON.AI switch, footer, PYXI guide |
| `js/labs-data.js` | All website copy, figures and links. Edit text here |
| `js/labs-app.js` | Pages and routing (`#research`, `#models`, `#semantic-layer`, `#tools`, `#team`), scroll behaviour |
| `css/site.css` | The pyxon.com stylesheet, unchanged, so both sites stay in step |
| `css/labs.css` | Only what is new for the Labs site |
| `assets/img/key-*.webp` | Key art made for this site |
| `assets/video/<name>.mp4` | Living loops of the key art, 1080p. `<name>-m.mp4` is the 720p copy phones get |
| `assets/video/film.mp4` | The Labs film, "Research that ships" (43 seconds, with sound). `film-m.mp4` is the 720p copy |

## Video

Each still becomes a silent loop only while it is on screen. The still stays as the fallback: when a visitor asks for reduced motion, saves data, or a file is missing, nothing moves and nothing breaks. `LAB.videos` in `js/labs-data.js` lists the loops in use; remove a name to return to its still. The bridge picture plays once and holds; the others loop.

The film loads only when a visitor presses play. Its narration is also offered as captions, from `LAB.film.cues`.

## Pages that stay on the current pyxon.ai

The interactive tools are linked, not rebuilt. Keep these addresses working when this design goes live:
`/gpu-lab`, `/llm-calculator`, `/aigp-exam`, `/blogs` and its articles, `/labs`, `/labs/projects`.

## Links to pyxon.com

Every link to pyxon.com goes through `LAB.links` in `js/labs-data.js`. If this site is opened with `?lang=ar` (or any language pyxon.com supports), links to pyxon.com carry the same language.

## Contact

info@pyxon.com · [pyxon.com](https://pyxon.com) · [pyxon.ai](https://www.pyxon.ai) · [LinkedIn](https://www.linkedin.com/company/pyxon)

© 2026 PYXON. All rights reserved.
