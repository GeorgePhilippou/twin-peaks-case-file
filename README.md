# Twin Peaks case file

Season 1 companion with a spoiler dial. Plain HTML, CSS and JavaScript, with no build step.

- `data.js`: every fact, tagged with the episode that reveals it (0 = pilot, 1-7). Never put a later name or outcome in an earlier entry.
- `art.js`: original SVG drawings. `app.js`: views, board, dial. `style.css`: look.
- Run: `python3 -m http.server 8947`, then `node tests/check.mjs <playwright dir> <webkit path>`. It opens every page at every dial setting and fails on spoilers, script errors or sideways overflow.

Facts were checked against Wikipedia and the Twin Peaks fan wiki. The Diane tapes are original.
