// Renders the Prime Time Dungeon cast from its sprite data to SVG (still frames):
//   node tools/render_cast.mjs
// writes images/cast.svg (the poster), moods.svg (every mood of every character)
// and layouts/prime-time-dungeon.svg (the settings preview, an illustration with no real terminal text).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const agents = join(root, "mods/primetime-agents");
// The mod's files have no package.json, so load sprites.js as a module by hand.
const source = readFileSync(join(agents, "sprites.js"), "utf8");
const { CAST, frame, ROOM, WIDTH, HEIGHT } = await import("data:text/javascript," + encodeURIComponent(source));

const rect = ([x, y, w, h, c, r]) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${r ? ` rx="${Math.min(r, w / 2, h / 2)}"` : ""}/>`;
function sprite(species, m, x, y, s) {
  const { legs, body } = frame(species, m);
  // A fading layer is drawn halfway through its fade.
  const layer = (l) => `<g${l.loop?.[0] === "opacity" ? ` opacity="${(l.loop[1].from + l.loop[1].to) / 2}"` : ""}>${l.rects.map(rect).join("")}</g>`;
  return `<g transform="translate(${x},${y}) scale(${s}) translate(${ROOM},0)">${[...legs, ...body].map(layer).join("")}</g>`;
}
const text = (x, y, size, fill, body, extra = "") =>
  `<text x="${x}" y="${y}" font-family="monospace" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="middle" ${extra}>${body}</text>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`;

const ids = Object.keys(CAST);
const poster = () => {
  const W = 1200, H = 620, out = [`<rect width="${W}" height="${H}" fill="#14101f"/>`];
  for (let x = 0; x < W; x += 40) out.push(`<rect x="${x}" width="20" height="${H}" fill="#1d1640"/>`);
  for (const [x, c] of [[120, "#ffd97a"], [380, "#ff5d7a"], [820, "#7df0ff"], [1080, "#c792ea"]]) out.push(`<path d="M${x - 12} 0h24l90 ${H}h-204z" fill="${c}" opacity="0.09"/>`);
  out.push(`<rect x="300" y="24" width="600" height="92" rx="14" fill="#0d0a16" stroke="#f5c451" stroke-width="4"/>`,
    text(600, 78, 44, "#f5c451", "PRIME TIME DUNGEON"), text(600, 104, 17, "#ff5d7a", "● LIVE FROM THE LOWER FLOORS"));
  ids.forEach((id, i) => {
    const top = i < 4, col = top ? i : i - 4;
    const x = top ? 60 + col * 280 : 200 + col * 280, y = top ? 150 : 390;
    out.push(`<ellipse cx="${x + 120}" cy="${y + 160}" rx="100" ry="14" fill="#00000077"/>`,
      sprite(id, i % 3 === 0 ? "happy" : "stab", x - 40, y, 0.68),
      text(x + 120, y + 194, 20, "#f4ecff", CAST[id].name), text(x + 120, y + 214, 13, "#a99bd0", CAST[id].role));
  });
  return svg(W, H, out.join(""));
};
const moods = () => {
  const M = ["stab", "angry", "scowl", "happy", "content", "snooze", "urge"];
  const cw = 200, ch = 150, W = M.length * cw, H = ids.length * ch;
  const out = [`<rect width="${W}" height="${H}" fill="#1e1a2e"/>`];
  ids.forEach((id, r) => M.forEach((m, c) => out.push(sprite(id, m, c * cw + 8, r * ch + 10, 0.5), text(c * cw + cw / 2, r * ch + ch - 8, 11, "#8d82ad", `${CAST[id].name} · ${m}`))));
  return svg(W, H, out.join(""));
};

const preview = () => {
  const box = (x, y, w, h, fill, stroke = "#342a50") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}"/>`;
  const label = (x, y, size, fill, body) => text(x, y, size, fill, body).replace('text-anchor="middle"', 'text-anchor="start"');
  const out = [`<rect width="640" height="360" fill="#100c1a"/>`, box(6, 6, 150, 348, "#1a1428"), box(162, 6, 472, 26, "#1a1428"), box(162, 38, 472, 292, "#1c1730", "#f5c451"), box(162, 336, 472, 18, "#1a1428")];
  out.push(label(16, 26, 13, "#ece6fb", "PRIME TIME"), label(16, 37, 8, "#8d82ad", "DUNGEON · LIVE"));
  for (let x = 10; x < 152; x += 20) out.push(`<rect x="${x}" y="46" width="10" height="92" fill="#221a45"/>`);
  out.push(`<path d="M30 46h12l30 92H6zM120 46h12l24 92H96z" fill="#ffd97a" opacity="0.12"/>`);
  for (const x of [34, 90]) out.push(box(x, 56, 34, 58, "#4f86c6", "#6d5f8c"), `<path d="M${x + 11} 56v58M${x + 23} 56v58" stroke="#0c0a16" stroke-width="2"/>`);
  for (const x of [8, 146]) out.push(`<rect x="${x}" y="46" width="10" height="92" fill="#8e2148"/>`);
  ["waffles", "clover", "pickle", "drift"].forEach((id, i) => {
    const x = 16 + (i % 2) * 70, y = 156 + Math.floor(i / 2) * 82;
    out.push(`<rect x="${x + 6}" y="${y - 8}" width="50" height="56" rx="22" fill="#6d2540" stroke="#5b5470" stroke-width="4"/>`,
      sprite(id, i === 2 ? "happy" : "content", x - 26, y, 0.25),
      `<rect x="${x}" y="${y + 45}" width="62" height="8" fill="#8a5a34"/>`, text(x + 31, y + 65, 8, "#ece6fb", CAST[id].name.split(" ").at(-1)));
  });
  ["01  build", "02  review", "03  tests"].forEach((t, i) => out.push(box(170 + i * 82, 11, 76, 16, i ? "#1a1428" : "#342a50", "#4a3d6b"), label(178 + i * 82, 22, 9, "#ece6fb", t)));
  out.push(sprite("waffles", "stab", 146, 42, 0.14), label(206, 56, 10, "#ece6fb", "Claude · LOOT APPRAISER"), `<path d="M162 70h472" stroke="#342a50"/>`);
  [["#f5c451", 150], ["#8d82ad", 290], ["#8d82ad", 250], ["#6be7d6", 200], ["#8d82ad", 320], ["#8fe388", 120], ["#8d82ad", 270], ["#f5c451", 60]]
    .forEach(([c, w], i) => out.push(`<rect x="178" y="${86 + i * 20}" width="${w}" height="6" rx="3" fill="${c}" opacity="0.7"/>`));
  out.push(sprite("hoot", "happy", 520, 250, 0.3), label(172, 348, 9, "#f5c451", "PRIME TIME DUNGEON"), label(300, 348, 9, "#b0a5cc", "4 IN THE PARTY · 1 QUESTING"));
  return svg(640, 360, out.join(""));
};

writeFileSync(join(root, "layouts/prime-time-dungeon.svg"), preview());
mkdirSync(join(root, "images"), { recursive: true });
writeFileSync(join(root, "images/cast.svg"), poster());
writeFileSync(join(root, "images/moods.svg"), moods());
console.log("wrote the cast sheets and the layout preview");
