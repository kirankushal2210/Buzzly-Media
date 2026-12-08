// Builds the "What we do" photos (public/media/what-we-do/) from the originals in ./source:
//   camera-photo.jpg          supplied by Buzzly (a camera rig held front on)
//   slate-pexels-918281.jpg   https://www.pexels.com/photo/918281/   (clapperboard on a desk)
// The slate is a Pexels photo (free to use, no attribution needed), a prop only.
//
//   node tools/what-we-do/prepare.mjs
//
// camera-lens.jpg the camera photo, a square centred on its lens glass (radius printed below as a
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

// Camera: source/camera-photo.jpg (1688 x 3000, supplied by Buzzly): someone holding a camera rig, lens front on.
// Cropped to the largest square centred on the lens glass so the lens sits in the middle of the screen while the
// photo covers it. Glass centre (881, 1465), glass radius 165 px in the original.
const CAM = { cx: 881, cy: 1465, glass: 165, half: 800 };
{
  const side = CAM.half * 2;
  await sharp(src("camera-photo.jpg"))
    .extract({ left: CAM.cx - CAM.half, top: CAM.cy - CAM.half, width: side, height: side })
    .jpeg({ quality: 88, mozjpeg: true }).toFile(out("camera-lens.jpg"));
  console.log("camera-lens.jpg, glass radius", (CAM.glass / side).toFixed(4), "of the width,", (CAM.glass / CAM.half * 100).toFixed(1) + "% of the half-width");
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
