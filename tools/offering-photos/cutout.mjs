// Turns the "What we do" photos (people on a plain white backdrop) into tight,
// transparent cut-outs for public/media/offerings/.
//
//   node tools/offering-photos/cutout.mjs            -> every image in tools/offering-photos/source/
//   node tools/offering-photos/cutout.mjs podcast    -> just source/podcast.(png|jpg|webp)
//
// How: the backdrop is whatever near-white area touches the image edge (flood fill),
// so white clothes inside the figure are kept. The outline is softened, the result
// is cropped to the subject and capped at 900 px.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const src = path.join(here, "source");
const out = path.resolve(here, "../../public/media/offerings");
mkdirSync(out, { recursive: true });

const TOL = 34;   // how far from the backdrop colour still counts as backdrop
const SOFT = 70;  // pixels this far or less from the backdrop get partial alpha on the edge

async function cutout(file) {
  const name = path.parse(file).name;
  const { data, info } = await sharp(path.join(src, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = i => [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];

  // Backdrop colour: the brightest of the four corners (avoids a cropped table or floor).
  const corners = [0, w - 1, (h - 1) * w, h * w - 1].map(px).sort((a, b) => (b[0] + b[1] + b[2]) - (a[0] + a[1] + a[2]));
  const bg = corners[0];
  const dist = i => { const p = px(i); return Math.max(Math.abs(p[0] - bg[0]), Math.abs(p[1] - bg[1]), Math.abs(p[2] - bg[2])); };

  const isBg = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (isBg[i] || dist(i) > TOL) continue;
    isBg[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }

  for (let i = 0; i < w * h; i++) {
    if (isBg[i]) { data[i * 4 + 3] = 0; continue; }
    const x = i % w, y = (i / w) | 0;
    const edge = (x > 0 && isBg[i - 1]) || (x < w - 1 && isBg[i + 1]) || (y > 0 && isBg[i - w]) || (y < h - 1 && isBg[i + w]);
    if (edge) data[i * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0.15, (dist(i) - TOL) / (SOFT - TOL))));
  }

  const size = Math.min(900, Math.max(w, h));
  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .resize(size, size, { fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(out, `${name}.png`));
  console.log(`${name}.png  (${w}x${h} source, backdrop rgb(${bg.join(",")}))`);
}

const only = process.argv[2];
for (const file of readdirSync(src).filter(f => /\.(png|jpe?g|webp)$/i.test(f))) {
  if (!only || path.parse(file).name === only) await cutout(file);
}
