# Twin Peaks case file

Live at https://georgephilippou.github.io/twin-peaks-case-file/

Companion to seasons 1 and 2, and the film Fire Walk with Me with its deleted scenes. Full spoilers throughout. Plain HTML, CSS and JavaScript, with no build step.

- `data.js`: season 1, `data2.js`: season 2, which adds to the same lists. Every fact is tagged with the episode that reveals it (0 = pilot, 1-29). Keep each list in episode order: the last entry is used as the current one. A fourth value on a fact is the episode in which Cooper learns it, when viewers know first.
- `HIND` in `data2.js` holds the hindsight notes on season 1. `LODGE` and `WALK` are the Lodge page. Clues whose tenth value is 2 go on the second board.
- `data3.js`: the film, stored as episode 30. A third value of 2 on a fact marks a deleted scene. `WEEK` is the day-by-day page, `MISSING` the deleted scenes, `CLASH` where film and series disagree, `AFTER` the extra hindsight notes, and clues whose tenth value is 3 go on the third board.
- `map.js`: the town map. It is written by `node tools/map.mjs`, so edit that file instead. It stops if a road ends in mid-air, runs through a building or mountain, or passes too close to another. Places are positioned by the two numbers after the episode in `PLACES`.
- `art.js`: original SVG drawings. `app.js`: views, boards and the map viewer. `style.css`: look.
- Run: `python3 -m http.server 8947`, then `tests/run.sh`. It opens every page in WebKit and fails on broken text, dead links, script errors or sideways overflow. `tests/labels.mjs` then checks the map at many zooms: no label may cover a building, another label or the buttons.

Facts were checked against Wikipedia and the Twin Peaks fan wiki. The Diane tapes are original.

`app-update.js` and `sw.js` keep installed copies up to date and make the site work offline.

Unofficial and fan-made. Twin Peaks was created by Mark Frost and David Lynch. Not connected with the show or its owners.
