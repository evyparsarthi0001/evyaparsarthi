// Final logo "K1 ribbon cart". Run: node brand/make-logo.mjs  → writes the SVG files.
import { writeFileSync } from "node:fs";

const SHAPE = {
  front: { d: "M72 67C80 67 83 61 85 54", w: 13 },
  base: { d: "M34 55C36 64 39 67 46 67H70", w: 13 },
  handle: { d: "M8 22H16C23 22 25 25 27 31L33 53", w: 13 },
  arrow: { d: "M46 47C56 45 66 36 77 21", w: 12, head: "M64 9L95 2L91 34z" },
};
const WHEELS = [43, 72];
const COLOR = {
  handle: ["#A06BFF", "#5A25E8", "#35108F"],
  base: ["#5BC0FF", "#1B74F2", "#0B3F9E"],
  front: ["#2FE0CB", "#00A198", "#006660"],
};
const draw = (p, c, extra = 0) =>
  `<path d="${p.d}" fill="none" stroke="${c}" stroke-width="${p.w + extra}" stroke-linecap="round"/>` +
  (p.head ? `<path d="${p.head}" fill="${c}" stroke="${c}" stroke-width="${4 + extra}" stroke-linejoin="round"/>` : "");
const wheel = (x, c, extra = 0) => `<circle cx="${x}" cy="86" r="${8 + extra / 2}" fill="${c}"/>`;

/** Full colour. depth = thickness of the 3D side, shadow = soft shadow on or off. */
export function colour({ depth = 7, shadow = true, box = "-4 -3 106 106" } = {}) {
  const f = shadow ? ' filter="url(#s)"' : "";
  const solid = (fn, side, top) => {
    let o = "";
    for (let i = depth; i > 0; i--) o += `<g transform="translate(${-i * 0.5} ${i * 0.75})">${fn(side)}</g>`;
    return `<g${f}>${o}${fn(top)}</g>`;
  };
  const grads = Object.entries(COLOR).map(([k, [a, b]]) => `<linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="72" y2="90"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="512" height="512"><title>E Vyapar Sarthi</title><defs>${grads}<linearGradient id="arrow" gradientUnits="userSpaceOnUse" x1="38" y1="60" x2="96" y2="6"><stop stop-color="#FF6A00"/><stop offset="1" stop-color="#FFD23F"/></linearGradient>${shadow ? '<filter id="s" filterUnits="userSpaceOnUse" x="-30" y="-30" width="170" height="170"><feDropShadow dx="-1" dy="3" stdDeviation="2" flood-color="#1E0A5A" flood-opacity=".42"/></filter>' : ""}</defs>` +
    WHEELS.map((x) => solid((c) => wheel(x, c), "#C25500", "#FFB21F") + `<circle cx="${x}" cy="86" r="2.9" fill="#fff"/>`).join("") +
    ["front", "base", "handle"].map((k) => solid((c) => draw(SHAPE[k], c), COLOR[k][2], `url(#${k})`)).join("") +
    solid((c) => draw(SHAPE.arrow, c), "#C25500", "url(#arrow)") + "</svg>\n";
}

/** One flat colour, with thin gaps between the parts: stamps, bills, stitching. */
export function flat(c) {
  const order = ["front", "base", "handle", "arrow"];
  const all = 'maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120"';
  const masks = order.map((k, i) => `<mask id="m${k}" ${all}><path d="M-10-10h120v120h-120z" fill="#fff"/>${order.slice(i + 1).map((n) => draw(SHAPE[n], "#000", 5)).join("")}</mask>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -4 104 104" width="512" height="512"><title>E Vyapar Sarthi</title><defs>${masks}<mask id="w" ${all}><path d="M-10-10h120v120h-120z" fill="#fff"/>${WHEELS.map((x) => `<circle cx="${x}" cy="86" r="3" fill="#000"/>`).join("")}</mask></defs>` +
    order.map((k) => `<g mask="url(#m${k})">${draw(SHAPE[k], c)}</g>`).join("") +
    `<g mask="url(#w)">${WHEELS.map((x) => wheel(x, c)).join("")}</g></svg>\n`;
}

const out = (p, s) => writeFileSync(new URL(p, import.meta.url), s);
out("../public/brand/logo-mark.svg", colour());
out("logo-mark.svg", colour());
out("logo-flat-navy.svg", flat("#1E1548"));
out("logo-flat-white.svg", flat("#FFFFFF"));
out("../src/app/icon.svg", colour({ depth: 3, shadow: false, box: "-1.500 -2 100 100" }));
