# ChE 102 study site

Khan-style notes → practice → repeat → unit exam for Units 1–6, every tutorial problem (Tutorials 1–8) with worked solutions, plus a midterm post-mortem.

## Run

```
cd site
python3 serve.py          # then open http://localhost:8102
```

No dependencies beyond Python 3 (standard library). Leave the terminal running while you study.

## Progress

Saved to `data/progress.json` on every answer (atomic write; the previous version is kept as
`data/progress.json.bak`). Back it up or copy it between machines as you like. If the page is opened
without the server, a yellow banner appears and answers are held in the browser temporarily, then
merged into the file the next time you open it through the server.

## Layout

- `js/core.js`   – formatting, molar-mass parser, RNG, SVG plots
- `js/unit1.js` … `js/unit6.js` – notes + question banks (most questions are generators, so "practice again" gives new numbers)
- `js/tutorials.js` – Tutorials 1–8: problems as set + solutions; practice reuses the unit generators
- `js/extras.js` – midterm post-mortem and formula sheet
- `js/app.js`    – routing, practice/exam engine, mastery tracking
- `serve.py`     – static server + `/api/progress` read/write
