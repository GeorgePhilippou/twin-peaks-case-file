# Twin Peaks case file

Live at https://georgephilippou.github.io/twin-peaks-case-file/

Companion to seasons 1 and 2 with a spoiler dial. Plain HTML, CSS and JavaScript, with no build step.

- `data.js`: season 1, `data2.js`: season 2, which adds to the same lists. Every fact is tagged with the episode that reveals it (0 = pilot, 1-29). Never put a later name or outcome in an earlier entry. A fourth value on a fact is the episode in which Cooper learns it, when viewers know first.
- `HIND` in `data2.js` holds the hindsight notes on season 1, available from episode 16. `LODGE` and `WALK` are the Lodge page. Clues whose tenth value is 2 go on the second board.
- `art.js`: original SVG drawings. `app.js`: views, boards, dial. `style.css`: look.
- Run: `python3 -m http.server 8947`, then `tests/run.sh`. It opens every page at every dial setting in WebKit and fails on spoilers, script errors or sideways overflow.

Facts were checked against Wikipedia and the Twin Peaks fan wiki. The Diane tapes are original.

`app-update.js` and `sw.js` keep installed copies up to date and make the site work offline.

Unofficial and fan-made. Twin Peaks was created by Mark Frost and David Lynch. Not connected with the show or its owners.
