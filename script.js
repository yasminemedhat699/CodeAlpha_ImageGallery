"use strict";

/* Artworks are inline SVG scenes (no external images, so nothing can break). */
function scene(id, sky, body) {
  return `<svg viewBox="0 0 400 300" role="img" aria-label="${id}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/>
    </linearGradient></defs>
    <rect width="400" height="300" fill="url(#g-${id})"/>${body}</svg>`;
}
const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const hills = (c1, c2) =>
  `<path d="M0 210 Q110 150 220 205 T400 195 V300 H0Z" fill="${c1}"/>
   <path d="M0 250 Q140 205 260 245 T400 240 V300 H0Z" fill="${c2}"/>`;
const buildings = (c, win) => {
  let s = "";
  const hs = [150, 210, 120, 240, 170, 200, 135];
  hs.forEach((h, i) => {
    const x = i * 58 - 6;
    s += `<rect x="${x}" y="${300 - h}" width="50" height="${h}" rx="4" fill="${c}"/>`;
    for (let r = 0; r < Math.floor(h / 34); r++)
      for (let col = 0; col < 3; col++)
        if ((r * 3 + col + i) % 3 !== 0)
          s += `<rect x="${x + 8 + col * 14}" y="${312 - h + r * 34}" width="8" height="11" rx="2" fill="${win}" opacity=".9"/>`;
  });
  return s;
};
const stars = (n, seed) => {
  let s = "", v = seed;
  for (let i = 0; i < n; i++) {
    v = (v * 9301 + 49297) % 233280;
    const x = (v / 233280) * 400;
    v = (v * 9301 + 49297) % 233280;
    const y = (v / 233280) * 220;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(i % 3) * 0.7 + 1}" fill="#fff" opacity="${0.45 + (i % 5) * 0.12}"/>`;
  }
  return s;
};
const waves = (colors) =>
  colors.map((c, i) =>
    `<path d="M0 ${150 + i * 34} Q100 ${110 + i * 34} 200 ${150 + i * 34} T400 ${150 + i * 34} V300 H0Z" fill="${c}" opacity="${0.55 + i * 0.15}"/>`
  ).join("");
const rings = (cx, cy, colors) =>
  colors.map((c, i) => `<circle cx="${cx}" cy="${cy}" r="${118 - i * 24}" fill="none" stroke="${c}" stroke-width="15" opacity=".85"/>`).join("");

const IMAGES = [
  { title: "Golden Hour Hills", cat: "nature", art: scene("hills", ["#ffd9a0", "#ff8a5c"], sun(305, 82, 38, "#fff3d6") + hills("#7a4a63", "#3d2b4f")) },
  { title: "Midnight Skyline", cat: "city", art: scene("skyline", ["#131a3a", "#3b2a6d"], stars(45, 7) + sun(338, 56, 24, "#f4f1de") + buildings("#0c1024", "#ffd166")) },
  { title: "Aurora Waves", cat: "abstract", art: scene("aurora", ["#062a33", "#0b3d5c"], waves(["#19d3a2", "#12b5cb", "#7c5cff", "#2b2a72"])) },
  { title: "Ringed Planet", cat: "space", art: scene("planet", ["#0a0f2e", "#241447"], stars(70, 21) +
      `<ellipse cx="200" cy="150" rx="150" ry="34" fill="none" stroke="#ffb454" stroke-width="10" opacity=".75"/>
       <circle cx="200" cy="150" r="72" fill="#7c5cff"/>
       <path d="M132 128 Q200 158 268 124" stroke="#a78bfa" stroke-width="14" fill="none" opacity=".7"/>
       <path d="M50 150 Q200 196 350 150" stroke="#ffd9a0" stroke-width="10" fill="none" opacity=".9"/>`) },
  { title: "Emerald Valley", cat: "nature", art: scene("valley", ["#b8f1cc", "#4ecdc4"], sun(80, 66, 30, "#fffbe6") + hills("#2e8b6e", "#14532d")) },
  { title: "Neon District", cat: "city", art: scene("neon", ["#1b1035", "#5c1a5e"], stars(25, 4) + buildings("#140b2e", "#ff5da2")) },
  { title: "Solar Rings", cat: "abstract", art: scene("rings", ["#160f2e", "#2b1650"], rings(200, 150, ["#ffb454", "#ff5da2", "#7c5cff", "#12b5cb", "#19d3a2"])) },
  { title: "Deep Field", cat: "space", art: scene("deep", ["#050816", "#101a4a"], stars(110, 99) +
      `<circle cx="96" cy="210" r="34" fill="#12b5cb"/><circle cx="318" cy="84" r="18" fill="#ff5da2"/>`) },
  { title: "Desert Dunes", cat: "nature", art: scene("dunes", ["#ffe3b3", "#f4a261"], sun(200, 92, 42, "#fff7e0") +
      `<path d="M0 205 Q150 155 400 225 V300 H0Z" fill="#e76f51"/>
       <path d="M0 252 Q200 205 400 262 V300 H0Z" fill="#bc4b2a"/>`) },
  { title: "Harbor Lights", cat: "city", art: scene("harbor", ["#0e2a47", "#17557f"], stars(30, 12) + buildings("#0a1e33", "#ffe29a") +
      `<rect y="262" width="400" height="38" fill="#0b3d5c"/>
       <path d="M20 278h60M150 288h80M290 276h70" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity=".8"/>`) },
  { title: "Prism Flow", cat: "abstract", art: scene("prism", ["#12082b", "#30135e"],
      `<polygon points="200,42 330,258 70,258" fill="none" stroke="#ffb454" stroke-width="9"/>
       <polygon points="200,96 282,240 118,240" fill="none" stroke="#12b5cb" stroke-width="9"/>
       <polygon points="200,146 238,224 162,224" fill="#ff5da2" opacity=".85"/>`) },
  { title: "Lunar Orbit", cat: "space", art: scene("moon", ["#0b1026", "#1e2a5a"], stars(80, 55) +
      `<circle cx="200" cy="148" r="66" fill="#e8ecf8"/>
       <circle cx="176" cy="126" r="13" fill="#c3cbdf"/><circle cx="228" cy="168" r="18" fill="#c3cbdf"/>
       <circle cx="206" cy="108" r="8" fill="#c3cbdf"/>
       <ellipse cx="200" cy="148" rx="150" ry="46" fill="none" stroke="#7c5cff" stroke-width="4" stroke-dasharray="10 12"/>`) },
];

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
let visible = IMAGES.map((_, i) => i); // indexes currently shown (for lightbox nav)
let current = 0;                       // position inside `visible`
let lastFocus = null;

IMAGES.forEach((img, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.dataset.cat = img.cat;
  card.style.animationDelay = `${i * 45}ms`;
  card.setAttribute("aria-label", `Open ${img.title}`);
  card.innerHTML = `${img.art}<span class="caption"><strong>${img.title}</strong><span>${img.cat}</span></span>`;
  card.addEventListener("click", () => openLightbox(i));
  grid.appendChild(card);
});

/* ---- Filters ---- */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    visible = [];
    [...grid.children].forEach((card, i) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("hide", !show);
      if (show) visible.push(i);
    });
    empty.hidden = visible.length > 0;
  });
});

/* ---- Lightbox ---- */
const lb = document.getElementById("lightbox");
const lbArt = document.getElementById("lbArt");
const lbTitle = document.getElementById("lbTitle");
const lbMeta = document.getElementById("lbMeta");
const lbCounter = document.getElementById("lbCounter");

function render() {
  const img = IMAGES[visible[current]];
  lbArt.innerHTML = img.art;
  lbTitle.textContent = img.title;
  lbMeta.textContent = img.cat;
  lbCounter.textContent = `${current + 1} / ${visible.length}`;
}
function openLightbox(index) {
  current = Math.max(0, visible.indexOf(index));
  lastFocus = document.activeElement;
  render();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}
function closeLightbox() {
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
const step = (d) => { current = (current + d + visible.length) % visible.length; render(); };

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => step(-1));
document.getElementById("lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === "ArrowRight") step(1);
});
/* Touch swipe */
let touchX = null;
lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  touchX = null;
}, { passive: true });
