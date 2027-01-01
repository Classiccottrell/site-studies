# Matt Cottrell’s site studies

Nine personal-site experiments share a static [index](index.html).

| Site | What to try |
| --- | --- |
| [Speaking](speaking/) | Browse three proposed UX sessions, download Matt’s speaker sheet and headshot, and get in touch about an event. |
| [Agency Studies](agency-studies/) | Set the conditions under which a travel assistant can rebook a cancelled train. |
| [Aftertouch](aftertouch/) | Draw a phrase, listen to it, and export the score as a PNG. |
| [Built to Break](built-to-break/) | Pull the cover portrait sideways to switch between ink and pencil. |
| [Optics](optics/) | Drag a sculpture to rotate it, then select it to open the project. |
| [After Hours](after-hours/) | Explore the studio by clicking objects or pressing 1–6. Press Escape to return to the desk. |
| [Wall](wall/) | Point at a column to widen it, then open it to read the case study. |
| [Queue](queue/) | Say how long you have, then press E to finish a record and open the next. |
| [Subtitles](subtitles/) | Scroll or press Play to run the film. Open the transcript to read it instead. |

## Run locally

From the repository root, run `python3 -m http.server 4200 --bind 127.0.0.1`, then visit <http://127.0.0.1:4200/>. The collection uses relative URLs so it can also be served under a project path. Keep `index.html`, `index.css` and all nine site folders together when hosting it. No build step is required. Wall, Queue and Subtitles load their typefaces from Google Fonts.

Run the interaction tests with Node.js 22.7 or newer.

```sh
node --test agency-studies/study.test.mjs aftertouch/instrument.test.mjs
```
