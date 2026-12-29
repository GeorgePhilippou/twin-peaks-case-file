# Twin Peaks case file

Live at https://georgephilippou.github.io/twin-peaks-case-file/

A wiki for the whole of Twin Peaks: seasons 1 and 2, the film Fire Walk with Me with its deleted scenes, and The Return. Full spoilers throughout. Plain HTML, CSS and JavaScript, with no build step.

- `data.js`: season 1, `data2.js`: season 2, which adds to the same lists. Every fact is tagged with the episode that reveals it (0 = pilot, 1-29). Keep each list in episode order: the last entry is used as the current one. A fourth value on a fact is the episode in which Cooper learns it, when viewers know first.
- `HIND` in `data2.js` holds the hindsight notes on season 1. `LODGE` and `WALK` are the Lodge page. Clues whose tenth value is 2 go on the second board.
- `data3.js`: the film, stored as episode 30. A third value of 2 on a fact marks a deleted scene. `WEEK` is the day-by-day page, `MISSING` the deleted scenes, `CLASH` where film and series disagree, `AFTER` the extra hindsight notes, and clues whose tenth value is 3 go on the third board.
- `data4.js`: The Return, stored as episodes 31 to 48 (Part 1 is 31). A third value of 3 on a fact means it comes only from Mark Frost's books. Clues whose tenth value is 4 go on the fourth board.
- `data5.js`: the Explained pages (`TOPICS`), the map of who is tied to whom (`NODES`, `EDGES`), the full timeline (`HISTORY`) and the open questions (`OPEN`). Every claim in a page's `sure` list says whether it is shown, said by a character, only in the books, or a reading that was never confirmed.
- `data6.js`: the Theories pages: the big theory in steps (`THEORY`, and its weak spots in `WEAK`), the answered questions (`ANSWERS`), and the other theories with how much each explains (`RIVALS`, `MARKS`). Nothing here is fact unless it is marked shown or said.
- Names in the text of Explained and episode pages turn into links by themselves. The word lists are `WORDS` and `LATER` near the end of `app.js`.
- `map.js`: the town map. It is written by `node tools/map.mjs`, so edit that file instead. It stops if a road ends in mid-air, runs through a building or mountain, or passes too close to another. Places are positioned by the two numbers after the episode in `PLACES`.
- `plates.js`: the small lit scenes, one for each person, clue, place and topic. It is written by `sh tools/plates/build.sh` from the files in `tools/plates`, so edit those. `0-kit.js` holds the shared colours, light and settings. An entry uses a scene by its name.
- `art.js`: the big drawings. `app.js`: views, boards and the map viewer. `style.css`: look.
- Run: `python3 -m http.server 8947`, then `tests/run.sh`. It opens every page in WebKit and fails on broken text, dead links, script errors or sideways overflow. `tests/labels.mjs` then checks the map at many zooms: no label may cover a building, another label or the buttons.

Facts were checked against Wikipedia and the Twin Peaks fan wiki. The Diane tapes are original.

`app-update.js` and `sw.js` keep installed copies up to date and make the site work offline.

Unofficial and fan-made. Twin Peaks was created by Mark Frost and David Lynch. Not connected with the show or its owners.
