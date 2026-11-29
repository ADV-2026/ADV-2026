# ADV-2026

Advent of Code 2026 – an advent calendar page with 24 doors, hosted on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `style.css` | Look & feel (orange frame for today's door: `.door.active`) |
| `script.js` | Door layout + date logic. Settings are in `CONFIG` at the top |
| `images/day01.png` … `images/day24.png` | The picture behind each door |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Opening a new day

1. Replace `images/dayNN.png` with your new picture (keep the same file name, e.g. `day05.png`).
   Any size works – the picture is scaled to fill the door.
2. Commit and push. GitHub Pages updates within a minute or two.

Today's door gets the orange frame automatically (date in the `Europe/Berlin` time zone).
Future doors are dimmed and can't be clicked; set `lockFutureDays: false` in `script.js` to change that.

## Testing

Add `?day=N` to the URL to see the calendar as it will look on December N,
e.g. `index.html?day=7`.

## Clicking a door

By default, clicking an opened door shows its picture enlarged.
To link each door somewhere instead, set `link` in `script.js`, e.g.
`link: "https://adventofcode.com/2026/day/{day}"`.

## Publishing on GitHub Pages

Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
The site will be at `https://<your-user>.github.io/ADV-2026/`.
