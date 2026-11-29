/* =========================================================
   Advent of Code 2026 – advent calendar
   ---------------------------------------------------------
   To open a new day, just replace images/dayNN.png
   (e.g. images/day05.png) and push to GitHub.
   ========================================================= */

const CONFIG = {
  year: 2026,
  month: 12,                 // December
  timeZone: "Europe/Berlin", // the day changes at midnight in this zone
  imageDir: "images/",
  // Where a click on an opened door goes. Use {day} as placeholder,
  // e.g. "https://adventofcode.com/2026/day/{day}" or "days/day{dd}.html".
  // Leave empty ("") to just show the picture enlarged.
  link: "",
  lockFutureDays: true,      // future doors are dimmed and not clickable
};

/* Mosaic layout on a 12 x 8 grid – every door has its own place and size.
   col/row = top-left cell (1-based), w/h = width/height in cells.        */
const COLS = 12, ROWS = 8;
const DOORS = [
  { day:  1, col:  6, row: 3, w: 4, h: 2 },
  { day:  2, col:  4, row: 3, w: 2, h: 4 },
  { day:  3, col: 11, row: 1, w: 2, h: 2 },
  { day:  4, col: 10, row: 8, w: 3, h: 1 },
  { day:  5, col:  1, row: 1, w: 1, h: 2 },
  { day:  6, col:  7, row: 1, w: 1, h: 2 },
  { day:  7, col:  5, row: 1, w: 2, h: 2 },
  { day:  8, col: 10, row: 6, w: 3, h: 2 },
  { day:  9, col:  1, row: 3, w: 3, h: 1 },
  { day: 10, col:  3, row: 4, w: 1, h: 3 },
  { day: 11, col:  4, row: 8, w: 2, h: 1 },
  { day: 12, col:  2, row: 1, w: 3, h: 2 },
  { day: 13, col:  8, row: 5, w: 2, h: 1 },
  { day: 14, col:  6, row: 6, w: 2, h: 3 },
  { day: 15, col:  6, row: 5, w: 2, h: 1 },
  { day: 16, col: 10, row: 5, w: 3, h: 1 },
  { day: 17, col:  1, row: 8, w: 3, h: 1 },
  { day: 18, col:  8, row: 6, w: 2, h: 3 },
  { day: 19, col:  1, row: 4, w: 2, h: 3 },
  { day: 20, col: 10, row: 3, w: 3, h: 2 },
  { day: 21, col:  9, row: 1, w: 2, h: 2 },
  { day: 22, col:  4, row: 7, w: 2, h: 1 },
  { day: 23, col:  8, row: 1, w: 1, h: 2 },
  { day: 24, col:  1, row: 7, w: 3, h: 1 },
];

const pad = n => String(n).padStart(2, "0");

/* Today's date in the configured time zone. ?day=7 in the URL simulates Dec 7 (handy for testing). */
function getToday() {
  const forced = new URLSearchParams(location.search).get("day");
  if (forced) return { year: CONFIG.year, month: CONFIG.month, day: Number(forced) };
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CONFIG.timeZone, year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(new Date());
  const get = t => Number(parts.find(p => p.type === t).value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/* How many doors are open: 0 before Dec 1, 1..24 in December, 24 afterwards. */
function openedCount(t) {
  const before = t.year < CONFIG.year || (t.year === CONFIG.year && t.month < CONFIG.month);
  if (before) return 0;
  if (t.year === CONFIG.year && t.month === CONFIG.month) return Math.min(t.day, 24);
  return 24;
}

function render() {
  const today = getToday();
  const opened = openedCount(today);
  const inDecember = today.year === CONFIG.year && today.month === CONFIG.month && today.day <= 24;
  const activeDay = inDecember ? today.day : null;

  // cache-buster changes daily, so replaced PNGs show up right away
  const v = `${today.year}${pad(today.month)}${pad(today.day)}`;

  const portrait = window.innerHeight > window.innerWidth * 1.1;
  const cal = document.getElementById("calendar");
  cal.style.setProperty("--cols", portrait ? ROWS : COLS);
  cal.style.setProperty("--rows", portrait ? COLS : ROWS);
  cal.innerHTML = "";

  for (const d of DOORS) {
    const btn = document.createElement("button");
    btn.className = "door";
    btn.dataset.day = d.day;
    // on portrait screens (phones) the grid is transposed so it still fits
    const [c, r, w, h] = portrait ? [d.row, d.col, d.h, d.w] : [d.col, d.row, d.w, d.h];
    btn.style.gridColumn = `${c} / span ${w}`;
    btn.style.gridRow = `${r} / span ${h}`;

    const locked = CONFIG.lockFutureDays && d.day > opened;
    if (locked) { btn.classList.add("locked"); btn.disabled = true; }
    if (d.day === activeDay) btn.classList.add("active");
    btn.setAttribute("aria-label", `Day ${d.day}${locked ? " (locked)" : ""}${d.day === activeDay ? " (today)" : ""}`);

    const img = document.createElement("img");
    img.src = `${CONFIG.imageDir}day${pad(d.day)}.png?v=${v}`;
    img.alt = "";
    img.loading = "eager";
    img.onerror = () => img.remove();   // missing PNG → plain coloured door

    const num = document.createElement("span");
    num.className = "num";
    num.textContent = d.day;

    btn.append(img, num);
    btn.addEventListener("click", () => openDoor(d.day, img.src));
    cal.append(btn);
  }

  const status = document.getElementById("status");
  if (opened === 0) {
    status.textContent = "The first door opens on December 1st ✨";
  } else if (activeDay) {
    status.textContent = `Day ${activeDay} is open – ${24 - activeDay} to go 🎄`;
  } else {
    status.textContent = "All 24 doors are open – Merry Christmas! 🎁";
  }
}

function openDoor(day, src) {
  if (CONFIG.link) {
    location.href = CONFIG.link.replace("{day}", day).replace("{dd}", pad(day));
    return;
  }
  const box = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-caption").textContent = `Day ${day}`;
  box.hidden = false;
}

document.getElementById("lightbox").addEventListener("click", e => { e.currentTarget.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") document.getElementById("lightbox").hidden = true; });

let lastPortrait = null;
window.addEventListener("resize", () => {
  const p = window.innerHeight > window.innerWidth * 1.1;
  if (p !== lastPortrait) { lastPortrait = p; render(); }
});

lastPortrait = window.innerHeight > window.innerWidth * 1.1;
render();
// re-check every minute so the orange frame moves at midnight without reload
let lastKey = JSON.stringify(getToday());
setInterval(() => {
  const key = JSON.stringify(getToday());
  if (key !== lastKey) { lastKey = key; render(); }
}, 60 * 1000);
