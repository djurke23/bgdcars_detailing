// Generiše tamne "premium" placeholder slike u /public dok ne ubacite prave fotografije.
// Pokretanje: npm run placeholders   (postojeće slike se NE prepisuju, osim uz --force)
import { mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

function svg({ w, h, label, sub = "", variant = "default", accent = "#e10600" }) {
  const dull = variant === "before";
  const bgA = dull ? "#3a3833" : "#141414";
  const bgB = dull ? "#24231f" : "#050505";
  const streak = dull ? 0.05 : 0.22;
  const fs = Math.round(Math.min(w, h) * 0.075);
  const car = `M ${w * 0.12} ${h * 0.7}
    C ${w * 0.16} ${h * 0.6}, ${w * 0.3} ${h * 0.56}, ${w * 0.38} ${h * 0.55}
    C ${w * 0.45} ${h * 0.44}, ${w * 0.6} ${h * 0.42}, ${w * 0.68} ${h * 0.53}
    C ${w * 0.78} ${h * 0.55}, ${w * 0.86} ${h * 0.6}, ${w * 0.88} ${h * 0.7} Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bgA}"/><stop offset="1" stop-color="${bgB}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.7" cy="0.3" r="0.7">
      <stop offset="0" stop-color="${accent}" stop-opacity="${dull ? 0.04 : 0.28}"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${dull ? "#5a5750" : "#2a2a2a"}"/>
      <stop offset="0.45" stop-color="${dull ? "#4a4842" : "#0d0d0d"}"/>
      <stop offset="1" stop-color="${dull ? "#33322d" : "#000"}"/>
    </linearGradient>
    <linearGradient id="streak" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#fff" stop-opacity="${streak}"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <path d="${car}" fill="url(#paint)" stroke="${dull ? "#6b675e" : "#333"}" stroke-width="2"/>
  <rect x="${-w * 0.2}" y="${h * 0.5}" width="${w * 1.4}" height="${h * 0.035}" fill="url(#streak)" transform="rotate(-12 ${w / 2} ${h / 2})"/>
  <rect x="${-w * 0.2}" y="${h * 0.58}" width="${w * 1.4}" height="${h * 0.012}" fill="url(#streak)" transform="rotate(-12 ${w / 2} ${h / 2})"/>
  <rect x="0" y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#000" opacity="0.45"/>
  <text x="${w / 2}" y="${h * 0.22}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="${fs}" letter-spacing="${fs * 0.08}" fill="#fff" fill-opacity="0.85">${label}</text>
  <text x="${w / 2}" y="${h * 0.22 + fs * 1.1}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${fs * 0.42}" fill="#fff" fill-opacity="0.45">${sub || `${w}×${h} · placeholder`}</text>
</svg>`;
}

async function make(rel, opts) {
  const out = path.join(root, "public", rel);
  if (!force && (await exists(out))) return;
  await mkdir(path.dirname(out), { recursive: true });
  const buf = Buffer.from(svg(opts));
  let img = sharp(buf);
  if (opts.variant === "before") img = img.blur(1.2).modulate({ saturation: 0.4 });
  if (out.endsWith(".png")) await img.png({ compressionLevel: 9 }).toFile(out);
  else await img.jpeg({ quality: 72, mozjpeg: true }).toFile(out);
  console.log("✓", rel);
}

const jobs = [];
const add = (rel, opts) => jobs.push(() => make(rel, opts));

add("images/hero/hero.jpg", { w: 2400, h: 1350, label: "BGDCARS DETAILING", sub: "hero.jpg · 2400×1350" });
add("images/og/og-default.jpg", { w: 1200, h: 630, label: "BGDCARS DETAILING", sub: "Premium Auto Detailing · Beograd" });

const services = [
  "keramicka-zastita",
  "poliranje",
  "dubinsko-pranje",
  "detailing-eksterijera",
  "detailing-enterijera",
  "polimerizacija-farova",
  "pranje-motora",
  "ppf-folija",
];
for (const s of services) add(`images/services/${s}.jpg`, { w: 1600, h: 1000, label: s.toUpperCase().replace(/-/g, " ") });

for (let i = 1; i <= 3; i++) add(`images/about/studio-${i}.jpg`, { w: 1600, h: 1100, label: `STUDIO ${i}` });
for (let i = 1; i <= 2; i++) add(`images/about/team-${i}.jpg`, { w: 900, h: 1100, label: `TIM ${i}` });
for (let i = 1; i <= 6; i++) add(`images/club/meet-${i}.jpg`, { w: 1400, h: i % 3 === 0 ? 1700 : 1000, label: `BGD CARS MEET ${i}` });

const blog = ["vosak-ili-keramika", "pranje-posle-poliranja", "zasto-farovi-zute"];
for (const b of blog) add(`images/blog/${b}.jpg`, { w: 1600, h: 900, label: b.toUpperCase().replace(/-/g, " ") });

const galleryCats = ["poliranje", "keramika", "enterijer", "farovi", "ppf", "poliranje", "keramika", "enterijer", "farovi", "ppf", "poliranje", "keramika", "enterijer", "farovi", "ppf", "poliranje", "keramika", "enterijer"];
const sizes = [
  [1200, 1500],
  [1500, 1000],
  [1200, 1200],
  [1200, 1600],
  [1500, 1000],
];
galleryCats.forEach((c, i) => {
  const [w, h] = sizes[i % sizes.length];
  const n = String(i + 1).padStart(2, "0");
  add(`gallery/g-${n}.jpg`, { w, h, label: `${c.toUpperCase()} ${n}` });
});

for (const p of ["poliranje", "farovi", "enterijer"]) {
  add(`before-after/${p}-before.jpg`, { w: 1600, h: 1000, label: `PRE · ${p.toUpperCase()}`, variant: "before" });
  add(`before-after/${p}-after.jpg`, { w: 1600, h: 1000, label: `POSLE · ${p.toUpperCase()}` });
}

for (const j of jobs) await j();

// Favicon / apple icon
const iconSvg = (s) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0a0a0a"/>
  <path d="M14 44 L32 14 L50 44 Z" fill="none" stroke="#e10600" stroke-width="5" stroke-linejoin="round"/>
  <rect x="24" y="36" width="16" height="4" fill="#fff"/>
</svg>`);
for (const [rel, s] of [
  ["../app/icon.png", 64],
  ["../app/apple-icon.png", 180],
]) {
  const out = path.join(root, "public", rel);
  if (!force && (await exists(out))) continue;
  await sharp(iconSvg(s)).png().toFile(out);
  console.log("✓", rel);
}
