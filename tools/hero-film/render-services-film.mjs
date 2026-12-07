/**
 * Renders the services film (tools/hero-film/services-film.ts): the
 * standalone film and the two homepage-hero backgrounds.
 *
 *   node tools/hero-film/render-services-film.mjs [origin] [--only=center,right,portrait] [--stills=t1,t2,...]
 *
 * Needs the dev server running (default http://127.0.0.1:5173, for the site's
 * fonts and the /media/reel photos), the QA harness's Playwright (qa/), and
 * ffmpeg on the PATH. Writes:
 *   media-source/services-film/buzzly-services-film.mp4   1920 × 1080, the film on its own
 *   public/media/hero/services-film.{mp4,webp}            1600 × 900, desktop hero background
 *   public/media/hero/services-film-mobile.{mp4,webp}     720 × 1280, phone hero background
 * With --stills, writes PNG stills at those times instead (to the OS temp folder) for review.
 *
 * Every frame is a pure function of time, so renders are exact and repeatable.
 */
import { createRequire } from "node:module";
import { spawn, execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const { chromium } = createRequire(path.join(root, "qa/package.json"))("playwright");
const ts = createRequire(path.join(root, "package.json"))("typescript");

const args = process.argv.slice(2);
const origin = args.find(a => !a.startsWith("--")) ?? "http://127.0.0.1:5173";
const flag = name => args.find(a => a.startsWith(`--${name}=`))?.split("=")[1];
const FPS = 24;

const OUTPUTS = [
  { mode: "center", width: 1920, height: 1080, file: path.join(root, "media-source/services-film/buzzly-services-film.mp4"), crf: 18, poster: false, quality: 0.95 },
  { mode: "right", width: 1600, height: 900, file: path.join(root, "public/media/hero/services-film.mp4"), crf: 31, poster: true, quality: 0.9 },
  { mode: "portrait", width: 720, height: 1280, file: path.join(root, "public/media/hero/services-film-mobile.mp4"), crf: 31, poster: true, quality: 0.9 },
];
const only = flag("only")?.split(",");
const stills = flag("stills")?.split(",").map(Number);

const source = await readFile(path.join(here, "services-film.ts"), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${origin}/robots.txt`);
await page.addScriptTag({ type: "module", content: `${js}\nwindow.__film = { drawServicesFilm, loadFilmPhotos, FILM_DURATION, FILM_SIZES, FILM_POSTER_TIME };` });
const { duration, posterTime } = await page.evaluate(async () => {
  const faces = [
    ["Instrument Serif", "instrument-serif-latin", "normal", "400"],
    ["Instrument Serif", "instrument-serif-italic-latin", "italic", "400"],
    ["DM Sans", "dm-sans-latin", "normal", "400 700"],
    ["Geist Mono", "geist-mono-latin", "normal", "100 900"],
  ];
  for (const [family, file, style, weight] of faces) {
    const face = new FontFace(family, `url(/fonts/${file}.woff2)`, { style, weight });
    document.fonts.add(await face.load());
  }
  while (!window.__film) await new Promise(r => setTimeout(r, 50));
  await window.__film.loadFilmPhotos();
  return { duration: window.__film.FILM_DURATION, posterTime: window.__film.FILM_POSTER_TIME };
});
console.log(`film: ${duration.toFixed(1)} s, poster at ${posterTime.toFixed(2)} s`);

const setup = (mode, width, height) => page.evaluate(({ mode, width, height }) => {
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext("2d");
  const size = window.__film.FILM_SIZES[mode];
  ctx.setTransform(width / size.w, 0, 0, height / size.h, 0, 0);
  window.__canvas = canvas; window.__ctx = ctx; window.__mode = mode;
}, { mode, width, height });

const frames = (times, type, quality) => page.evaluate(({ times, type, quality }) => times.map(t => {
  window.__film.drawServicesFilm(window.__ctx, t, window.__mode);
  return window.__canvas.toDataURL(type, quality).split(",")[1];
}), { times, type, quality });

for (const o of OUTPUTS.filter(o => !only || only.includes(o.mode))) {
  await setup(o.mode, o.width, o.height);
  if (stills) {
    const dir = path.join(os.tmpdir(), "buzzly-services-film-stills");
    await mkdir(dir, { recursive: true });
    const data = await frames(stills, "image/png");
    await Promise.all(data.map((b64, i) => writeFile(path.join(dir, `${o.mode}-${stills[i].toFixed(2).padStart(6, "0")}.png`), Buffer.from(b64, "base64"))));
    console.log(`stills → ${dir}`);
    continue;
  }
  await mkdir(path.dirname(o.file), { recursive: true });
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "slow", "-crf", String(o.crf), "-pix_fmt", "yuv420p", "-profile:v", "high", "-g", String(FPS * 4),
    "-movflags", "+faststart", "-an", o.file], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((resolve, reject) => ff.on("close", code => (code ? reject(new Error(`ffmpeg exited ${code}`)) : resolve())));
  const total = Math.round(duration * FPS), BATCH = 12;
  for (let start = 0; start < total; start += BATCH) {
    const times = Array.from({ length: Math.min(BATCH, total - start) }, (_, k) => (start + k) / FPS);
    for (const b64 of await frames(times, "image/jpeg", o.quality)) {
      if (!ff.stdin.write(Buffer.from(b64, "base64"))) await new Promise(r => ff.stdin.once("drain", r));
    }
    process.stdout.write(`\r${o.mode}: ${Math.min(start + BATCH, total)}/${total}`);
  }
  ff.stdin.end();
  await done;
  process.stdout.write("\n");
  if (o.poster) {
    const [b64] = await frames([posterTime], "image/png");
    const png = path.join(os.tmpdir(), `buzzly-film-poster-${o.mode}.png`);
    await writeFile(png, Buffer.from(b64, "base64"));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", "70", o.file.replace(/\.mp4$/, ".webp")], { stdio: "inherit" });
  }
  console.log(`wrote ${path.relative(root, o.file)}`);
}
await browser.close();
