// Builds the "What we do" photos (public/media/what-we-do/) from the two Pexels originals in ./source:
//   camera-pexels-6664776.jpg https://www.pexels.com/photo/6664776/  (video camera with a matte box, front on)
//   slate-pexels-918281.jpg   https://www.pexels.com/photo/918281/   (clapperboard on a desk)
// Pexels licence: free to use, no attribution needed. Both are props only, never shown as Buzzly's own.
//
//   node tools/what-we-do/prepare.mjs
//
// camera.jpg      the camera on a dark backdrop, a square centred on its lens glass (radius printed below as a
//                 fraction of the width). LensZoom.tsx cuts that circle out with a mask.
// slate-stick.webp one repeat of the slate's top clapper stick (white chevrons on black), tiled across the band.
// slate-bar.webp   one repeat of the striped bar under it. The band in LensZoom.tsx repeats both edge to edge,
//                  so it can be any height; the stick swings shut on its own layer.
// Coordinates below are pixels in the 3200 px-wide slate original.
import sharp from "sharp";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const src = f => path.join(here, "source", f);
const out = f => path.resolve(here, "../../public/media/what-we-do", f);

// Camera: Pexels 6664776 (video camera with a matte box, front on), background removed with Adobe
// (source/camera-cutout.png, same size as the original). Placed on a dark spotlight backdrop in a square
// centred on the lens glass: glass centre (1632, 2834), glass radius 160 px in the 3456 px original.
const CAM = { cx: 1632, cy: 2834, glass: 160, half: 2520, out: 4000 };
{
  const side = CAM.half * 2;
  const backdrop = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}">
    <defs><radialGradient id="g" cx="50%" cy="46%" r="50%"><stop offset="0" stop-color="#23211f"/><stop offset=".55" stop-color="#0d0c0c"/><stop offset=".92" stop-color="#070707"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}">
    <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".74" stop-color="#070707" stop-opacity="0"/><stop offset=".97" stop-color="#070707"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#f)"/></svg>`);
  const left = CAM.half - CAM.cx, top = CAM.half - CAM.cy;
  const cut = await sharp(src("camera-cutout.png")).extract({ left: 0, top: -top, width: 3456, height: Math.min(5184 + top, side) }).png().toBuffer();
  const canvas = await sharp(backdrop).flatten({ background: "#070707" })
    .composite([{ input: cut, left, top: 0 }, { input: fade, left: 0, top: 0 }]).png().toBuffer();
  await sharp(canvas).resize(CAM.out).jpeg({ quality: 84, mozjpeg: true }).toFile(out("camera.jpg"));
  console.log("camera.jpg, glass radius", (CAM.glass / side).toFixed(4), "of the width");
}

// Slate stripes: the chevrons repeat every 453 px; x 1420 to 1873 starts and ends in black on both rows.
const TILE = { left: 1420, width: 453 };
const STICK = { top: 406, bottom: 578 }, BAR = { top: 584, bottom: 756 };
for (const [name, rows] of [["slate-stick.webp", STICK], ["slate-bar.webp", BAR]]) {
  await sharp(src("slate-pexels-918281.jpg"))
    .extract({ left: TILE.left, top: rows.top, width: TILE.width, height: rows.bottom - rows.top })
    .resize({ height: 120 }).webp({ quality: 86 }).toFile(out(name));
}
console.log("slate tiles: aspect", (TILE.width / (STICK.bottom - STICK.top)).toFixed(3));
