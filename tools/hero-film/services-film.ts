/**
 * The services film: a motion-graphics story of everything Buzzly does, in
 * three chapters (Media, Marketing, Social Media Management) and one scene per
 * service. It plays behind the homepage hero and stands on its own as a film.
 *
 * It is drawn, not filmed: `drawServicesFilm(ctx, t, mode)` paints the frame
 * at film-time `t` (0 → FILM_DURATION), every frame a pure function of `t`,
 * so renders are exact and repeatable (tools/hero-film/render-services-film.mjs).
 * Dark ground, cream line work, red accents and the site's three typefaces.
 *
 * Modes share one timeline and differ only in layout:
 * - "center": the standalone film, 1600 × 900 design units (scaled on render);
 * - "right": the desktop hero background, the story kept to the right so the
 *   hero's headline on the left stays on a calm ground;
 * - "portrait": the phone hero background, 720 × 1280, the story kept to the top.
 *
 * No numbers, names, clients or results appear anywhere: the scenes show what
 * each service is, never what it achieved. Service copy follows lib/verticals.ts.
 * The photographs are Pexels mood photography (public/media/reel/LICENSES.md),
 * shown in black and white and never captioned as Buzzly's own team or clients.
 */

export type FilmMode = "center" | "right" | "portrait";

/** Each mode's design size; the renderer may scale it. */
export const FILM_SIZES: Record<FilmMode, { w: number; h: number }> = {
  center: { w: 1600, h: 900 },
  right: { w: 1600, h: 900 },
  portrait: { w: 720, h: 1280 },
};

type Ctx = CanvasRenderingContext2D;
type Illus = (c: Ctx, t: number) => void;
type Service = { title: string; copy: string; draw: Illus };
type Chapter = { no: string; name: string; card: [string, string]; ghost: string; tab: string; services: Service[] };

const INK = "#151313", RED = "#ef342d", CREAM = "#f5efdf", GROUND = "#0d0b0b", PANEL = "#1c1817", PANEL2 = "#2a2322";
const SERIF = "'Instrument Serif', serif", SANS = "'DM Sans', sans-serif", MONO = "'Geist Mono', monospace";
const TAU = Math.PI * 2;

// ---------- timing ----------
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const raw = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lin = (x: number) => x;
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const out = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => { const k = 1.7; return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2); };
const seg = (t: number, a: number, b: number, e: (x: number) => number = io) => e(raw(t, a, b));
/** Springs in from `a` (slight overshoot). */
const pop = (t: number, a: number, d = 0.42) => seg(t, a, a + d, back);
const appear = (t: number, a: number, d = 0.4) => seg(t, a, a + d, out);
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cr = (a: number) => `rgba(245,239,223,${clamp(a)})`;
const rd = (a: number) => `rgba(239,52,45,${clamp(a)})`;
const ik = (a: number) => `rgba(21,19,19,${clamp(a)})`;
const mono = (px: number) => `500 ${px}px ${MONO}`;

// ---------- drawing primitives ----------
function txt(c: Ctx, s: string, x: number, y: number, font: string, color: string, a = 1, align: CanvasTextAlign = "left") {
  if (a <= 0.002) return;
  c.save(); c.globalAlpha *= clamp(a); c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y); c.restore();
}
function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); }
function box(c: Ctx, x: number, y: number, w: number, h: number, r: number, fill?: string, stroke?: string, lw = 2) {
  rr(c, x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function circle(c: Ctx, x: number, y: number, r: number, fill?: string, stroke?: string, lw = 2) {
  c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, color: string, lw = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = "round"; c.stroke();
}
/** Runs `draw` scaled about (x, y) and faded by the same amount (clamped). */
function scaled(c: Ctx, x: number, y: number, s: number, draw: () => void) {
  if (s <= 0.002) return;
  c.save(); c.globalAlpha *= clamp(s); c.translate(x, y); c.scale(s, s); c.translate(-x, -y); draw(); c.restore();
}
function heart(c: Ctx, x: number, y: number, s: number, color: string) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20); c.beginPath();
  c.moveTo(0, 6); c.bezierCurveTo(-12, -2, -9, -12, 0, -6); c.bezierCurveTo(9, -12, 12, -2, 0, 6);
  c.fillStyle = color; c.fill(); c.restore();
}
function bubble(c: Ctx, x: number, y: number, s: number, color: string) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20);
  rr(c, -9, -8, 18, 13, 5); c.moveTo(-4, 5); c.lineTo(-7, 10); c.lineTo(1, 5);
  c.fillStyle = color; c.fill(); c.restore();
}
function plane(c: Ctx, x: number, y: number, s: number, color: string) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20); c.beginPath();
  c.moveTo(-9, -1); c.lineTo(9, -8); c.lineTo(3, 9); c.lineTo(0, 2); c.closePath();
  c.fillStyle = color; c.fill(); c.restore();
}
function bookmark(c: Ctx, x: number, y: number, s: number, color: string) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20); c.beginPath();
  c.moveTo(-6, -9); c.lineTo(6, -9); c.lineTo(6, 9); c.lineTo(0, 4); c.lineTo(-6, 9); c.closePath();
  c.fillStyle = color; c.fill(); c.restore();
}
function person(c: Ctx, x: number, y: number, s: number, color: string) {
  circle(c, x, y - s * 0.32, s * 0.24, color);
  c.beginPath(); c.arc(x, y + s * 0.42, s * 0.44, Math.PI, 0); c.closePath(); c.fillStyle = color; c.fill();
}
function playIcon(c: Ctx, x: number, y: number, s: number, color: string) {
  c.beginPath(); c.moveTo(x - s * 0.4, y - s * 0.5); c.lineTo(x + s * 0.55, y); c.lineTo(x - s * 0.4, y + s * 0.5); c.closePath(); c.fillStyle = color; c.fill();
}
function check(c: Ctx, x: number, y: number, s: number, color: string, lw = 3) {
  c.beginPath(); c.moveTo(x - s * 0.45, y); c.lineTo(x - s * 0.1, y + s * 0.35); c.lineTo(x + s * 0.5, y - s * 0.35);
  c.strokeStyle = color; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round"; c.stroke();
}
/** A pill with centred mono text; returns its width. */
function chip(c: Ctx, label: string, x: number, y: number, size: number, fill: string, color: string, stroke?: string) {
  c.save(); c.font = mono(size); const w = c.measureText(label).width + size * 1.9; c.restore();
  const h = size * 2.2;
  box(c, x - w / 2, y - h / 2, w, h, h / 2, fill, stroke, 2);
  txt(c, label, x, y + size * 0.36, mono(size), color, 1, "center");
  return w;
}
function brackets(c: Ctx, x: number, y: number, w: number, h: number, len: number, color: string, lw = 4) {
  c.save(); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = "round"; c.beginPath();
  for (const [px, py, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]] as const) {
    c.moveTo(px + dx * len, py); c.lineTo(px, py); c.lineTo(px, py + dy * len);
  }
  c.stroke(); c.restore();
}

// ---------- photographs ----------
const PHOTO_SOURCES = {
  plan: "/media/reel/plan-notebook.jpg",
  operator: "/media/reel/film-camera-operator.jpg",
  rig: "/media/reel/film-camera-rig.jpg",
  desk: "/media/reel/edit-desk.jpg",
  timeline: "/media/reel/edit-timeline.jpg",
  phone: "/media/reel/post-phone.jpg",
} as const;
type PhotoKey = keyof typeof PHOTO_SOURCES;
const photos: Partial<Record<PhotoKey, HTMLImageElement>> = {};
let photosLoading: Promise<void> | null = null;

/** Loads the film's photographs (once); resolves when each has loaded or failed. */
export function loadFilmPhotos(): Promise<void> {
  if (!photosLoading) {
    photosLoading = Promise.all((Object.keys(PHOTO_SOURCES) as PhotoKey[]).map(key => new Promise<void>(resolve => {
      const img = new Image();
      img.onload = () => { photos[key] = img; resolve(); };
      img.onerror = () => resolve();
      img.src = PHOTO_SOURCES[key];
    }))).then(() => undefined);
  }
  return photosLoading;
}

/** A photo covering a rounded rect, black and white, zoomed about (fu, fv). */
function framed(c: Ctx, key: PhotoKey, x: number, y: number, w: number, h: number, r: number, zoom = 1, fu = 0.5, fv = 0.5) {
  c.save(); rr(c, x, y, w, h, r); c.clip();
  const img = photos[key];
  if (img) {
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom, dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    const dx = Math.min(x, Math.max(x + w - dw, x + w / 2 - fu * dw)), dy = Math.min(y, Math.max(y + h - dh, y + h / 2 - fv * dh));
    c.filter = "grayscale(1) brightness(0.82) contrast(1.08)";
    c.drawImage(img, dx, dy, dw, dh);
  } else { c.fillStyle = PANEL2; c.fillRect(x, y, w, h); }
  c.restore();
}

// =====================================================================
// Scenes. Each draws in its own 800 × 560 space; `t` is seconds into the
// scene (0 → SCENE). Entrances finish by ~2 s; loops keep it alive after.
// =====================================================================

// ---------- Buzzly Media ----------
const podcast: Illus = (c, t) => {
  ([[285, 0.05, -1], [515, 0.18, 1]] as const).forEach(([x, s, dir]) => {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 1.1 + i / 3) % 1, a = (1 - ph) * appear(t, s + 0.35) * 0.6;
      c.beginPath(); c.arc(x, 152, 46 + ph * 80, dir < 0 ? Math.PI - 0.45 : -0.45, dir < 0 ? Math.PI + 0.45 : 0.45);
      c.strokeStyle = rd(a); c.lineWidth = 3; c.stroke();
    }
    scaled(c, x, 300, pop(t, s), () => {
      line(c, x, 214, x, 300, cr(0.55), 4);
      c.beginPath(); c.ellipse(x, 302, 46, 9, 0, 0, TAU); c.strokeStyle = cr(0.55); c.lineWidth = 3; c.stroke();
      c.beginPath(); c.arc(x, 168, 42, 0.12 * Math.PI, 0.88 * Math.PI); c.strokeStyle = cr(0.55); c.lineWidth = 4; c.stroke();
      box(c, x - 28, 96, 56, 112, 28, PANEL, cr(0.9), 3);
      for (let i = 0; i < 4; i++) line(c, x - 17, 122 + i * 13, x + 17, 122 + i * 13, cr(0.3), 2);
      c.fillStyle = RED; c.fillRect(x - 27, 176, 54, 8);
    });
  });
  scaled(c, 400, 130, pop(t, 0.32), () => {
    c.beginPath(); c.arc(400, 138, 34, Math.PI, 0); c.strokeStyle = cr(0.85); c.lineWidth = 5; c.stroke();
    box(c, 356, 130, 16, 36, 7, RED); box(c, 428, 130, 16, 36, 7, RED);
  });
  const pa = appear(t, 0.22);
  c.save(); c.globalAlpha *= pa; c.translate(0, (1 - pa) * 24);
  box(c, 120, 340, 560, 160, 24, PANEL, cr(0.18), 2);
  const r = seg(t, 0.35, 2.3, lin), n = 58;
  for (let i = 0; i < n; i++) {
    const x = 152 + i * (496 / (n - 1)), on = i / n < r;
    const h = on ? 5 + 34 * Math.abs(Math.sin(i * 0.55 + t * 5)) * (0.3 + 0.7 * hash(i)) : 3;
    c.fillStyle = on ? (i / n > r - 0.07 ? RED : cr(0.85)) : cr(0.14);
    c.fillRect(x - 2.5, 445 - h, 5, h * 2);
  }
  circle(c, 152, 371, 6, rd(Math.sin(t * 7) > -0.2 ? 1 : 0.25));
  txt(c, "REC", 166, 376, mono(15), cr(0.8));
  txt(c, "NOW RECORDING", 648, 376, mono(15), cr(0.45), 1, "right");
  c.restore();
};

const interviews: Illus = (c, t) => {
  line(c, 80, 402, 720, 402, cr(0.14), 2);
  ([[230, 0.0], [570, 0.12]] as const).forEach(([x, s]) => {
    scaled(c, x, 400, pop(t, s), () => {
      line(c, x - 40, 322, x - 46, 400, cr(0.4), 4); line(c, x + 40, 322, x + 46, 400, cr(0.4), 4);
      box(c, x - 54, 312, 108, 14, 6, PANEL2, cr(0.5), 2);
      person(c, x, 258, 118, cr(0.86));
    });
  });
  const f = seg(t, 0.5, 1.0, out), fa = appear(t, 0.45);
  const bw = lerp(270, 176, f), bh = lerp(300, 206, f);
  c.save(); c.globalAlpha *= fa; brackets(c, 570 - bw / 2, 250 - bh / 2, bw, bh, 26, RED, 4); c.restore();
  txt(c, "FOCUS", 570, 250 + bh / 2 + 26, mono(13), RED, fa * f);
  scaled(c, 400, 460, pop(t, 0.22), () => {
    line(c, 400, 378, 372, 460, cr(0.5), 3); line(c, 400, 378, 428, 460, cr(0.5), 3); line(c, 400, 378, 400, 460, cr(0.5), 3);
    box(c, 362, 330, 72, 50, 8, PANEL, cr(0.9), 3);
    box(c, 434, 340, 20, 30, 4, PANEL2, cr(0.9), 3);
    box(c, 374, 318, 30, 12, 4, cr(0.5));
    circle(c, 378, 344, 5, rd(Math.sin(t * 6) > 0 ? 1 : 0.3));
  });
  const l = seg(t, 0.9, 1.3, out), l2 = seg(t, 1.05, 1.45, out);
  box(c, 90, 478, 290 * l, 38, 4, RED);
  txt(c, "IN CONVERSATION", 106, 503, mono(16), INK, seg(t, 1.15, 1.35));
  box(c, 90, 518, 230 * l2, 32, 4, CREAM);
  txt(c, "Founder · Creator", 106, 540, `600 17px ${SANS}`, INK, seg(t, 1.3, 1.5));
};

const original: Illus = (c, t) => {
  const kinds = ["film", "photo", "quote", "carousel", "audio", "story"] as const;
  kinds.forEach((kind, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 75 + col * 225, y = 95 + row * 190, w = 200, h = 165, cx = x + w / 2, cy = y + h / 2;
    const k = seg(t, 0.08 + i * 0.11, 0.5 + i * 0.11, back);
    if (k <= 0.002) return;
    c.save(); c.globalAlpha *= clamp(k); c.translate(cx, cy); c.scale(1, Math.max(0.01, k)); c.translate(-cx, -cy);
    if (kind === "photo") {
      framed(c, "operator", x, y, w, h, 16, 1.1, 0.5, 0.4);
      box(c, x, y, w, h, 16, undefined, cr(0.25), 2);
    } else if (kind === "quote") {
      box(c, x, y, w, h, 16, CREAM);
      txt(c, "“", x + 18, y + 84, `400 96px ${SERIF}`, RED);
      box(c, x + 24, y + 100, 150, 10, 5, ik(0.6)); box(c, x + 24, y + 120, 104, 10, 5, ik(0.35));
    } else {
      box(c, x, y, w, h, 16, PANEL, cr(0.22), 2);
      if (kind === "film") { circle(c, cx, cy - 10, 28, RED); playIcon(c, cx + 3, cy - 10, 24, CREAM); }
      if (kind === "carousel") {
        for (let j = 2; j >= 0; j--) box(c, x + 44 + j * 12, y + 26 + j * 8, 92, 82, 10, j === 0 ? cr(0.85) : PANEL2, cr(0.4), 2);
        [0, 1, 2].forEach(j => circle(c, cx - 14 + j * 14, y + 132, 4, j === 0 ? RED : cr(0.35)));
      }
      if (kind === "audio") for (let j = 0; j < 17; j++) {
        const hh = 6 + 30 * Math.abs(Math.sin(j * 0.8 + t * 4)) * (0.4 + 0.6 * hash(j + 9));
        c.fillStyle = j % 4 === 0 ? RED : cr(0.75); c.fillRect(x + 30 + j * 8.6, cy - 8 - hh, 4, hh * 2);
      }
      if (kind === "story") {
        box(c, x + 22, y + 26, 130, 14, 7, cr(0.85));
        for (let j = 0; j < 4; j++) box(c, x + 22, y + 56 + j * 18, 156 - (j % 2) * 40, 8, 4, cr(0.25));
      }
      txt(c, kind.toUpperCase(), x + 18, y + h - 16, mono(13), cr(0.5));
    }
    c.restore();
  });
  scaled(c, 640, 66, pop(t, 0.95), () => {
    c.save(); c.translate(640, 66); c.rotate(-0.07); chip(c, "ORIGINALS", 0, 0, 16, RED, CREAM); c.restore();
  });
};

function stripes(c: Ctx, x: number, y: number, w: number, h: number) {
  c.save(); rr(c, x, y, w, h, 4); c.fillStyle = CREAM; c.fill(); c.clip();
  c.fillStyle = INK;
  for (let s = -h; s < w; s += 56) { c.beginPath(); c.moveTo(x + s, y + h); c.lineTo(x + s + 28, y + h); c.lineTo(x + s + 28 + h, y); c.lineTo(x + s + h, y); c.closePath(); c.fill(); }
  c.restore();
  box(c, x, y, w, h, 4, undefined, cr(0.9), 3);
}
const videoProduction: Illus = (c, t) => {
  const fr = appear(t, 0.18);
  c.save(); c.globalAlpha *= fr; c.translate((1 - fr) * 50, 0);
  framed(c, "rig", 500, 50, 250, 340, 18, 1.04 + t * 0.02, 0.5, 0.45);
  brackets(c, 516, 66, 218, 308, 22, cr(0.9), 3);
  circle(c, 538, 92, 6, rd(Math.sin(t * 7) > -0.2 ? 1 : 0.25));
  txt(c, "REC", 552, 97, mono(14), CREAM);
  c.restore();
  scaled(c, 300, 320, pop(t, 0.04), () => {
    box(c, 150, 240, 300, 182, 10, PANEL, cr(0.85), 3);
    (["PROD.", "SCENE", "TAKE"] as const).forEach((s, i) => {
      txt(c, s, 170, 282 + i * 38, mono(15), cr(0.55));
      line(c, 250, 286 + i * 38, 430, 286 + i * 38, cr(0.2), 2);
    });
    txt(c, "Buzzly", 250, 278, `italic 400 26px ${SERIF}`, RED);
    stripes(c, 150, 200, 300, 40);
    const shut = seg(t, 0.45, 0.78, x => x * x);
    c.save(); c.translate(150, 200); c.rotate(-0.52 * (1 - shut)); stripes(c, 0, -40, 300, 40); c.restore();
    circle(c, 150, 200, 7, CREAM);
  });
  const fl = t > 0.78 ? 1 - seg(t, 0.78, 1.2, out) : 0;
  if (fl > 0) for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.85 + i * 0.22, r0 = 26 + (1 - fl) * 30;
    line(c, 455 + Math.cos(a) * r0, 196 + Math.sin(a) * r0, 455 + Math.cos(a) * (r0 + 26), 196 + Math.sin(a) * (r0 + 26), cr(fl), 3);
  }
  const sa = appear(t, 0.3);
  c.save(); c.globalAlpha *= sa; rr(c, 40, 452, 720, 96, 8); c.clip();
  c.fillStyle = "#0a0808"; c.fillRect(40, 452, 720, 96);
  const keys: PhotoKey[] = ["operator", "desk", "rig", "timeline", "plan", "phone"];
  const off = (t * 90) % 162;
  for (let k = -1; k < 6; k++) framed(c, keys[(k + 6) % 6], 52 + k * 162 - off, 470, 150, 60, 4, 1.2);
  for (let k = -1; k < 32; k++) {
    const hx = 46 + k * 24 - ((t * 90) % 24);
    box(c, hx, 457, 12, 8, 2, cr(0.5)); box(c, hx, 535, 12, 8, 2, cr(0.5));
  }
  c.restore();
};

function cube(c: Ctx, cx: number, cy: number) {
  const top: [number, number][] = [[cx, cy - 110], [cx + 96, cy - 55], [cx, cy], [cx - 96, cy - 55]];
  const left: [number, number][] = [[cx - 96, cy - 55], [cx, cy], [cx, cy + 110], [cx - 96, cy + 55]];
  const right: [number, number][] = [[cx, cy], [cx + 96, cy - 55], [cx + 96, cy + 55], [cx, cy + 110]];
  for (const [pts, fill] of [[top, CREAM], [left, PANEL2], [right, RED]] as const) {
    c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    c.fillStyle = fill; c.fill(); c.strokeStyle = cr(0.9); c.lineWidth = 3; c.lineJoin = "round"; c.stroke();
  }
  line(c, cx - 48, cy - 82, cx + 48, cy - 28, ik(0.55), 6);
  circle(c, cx + 48, cy + 27, 18, undefined, CREAM, 4);
}
const branded: Illus = (c, t) => {
  const cx = 400, cy = 292 + Math.sin(t * 2) * 6;
  const orbit = appear(t, 0.2);
  c.save(); c.setLineDash([6, 10]); c.beginPath(); c.ellipse(400, 290, 292, 106, 0, 0, TAU); c.strokeStyle = cr(0.22 * orbit); c.lineWidth = 2; c.stroke(); c.restore();
  const labels = ["FILM", "REEL", "POST", "STORY"];
  const chips = labels.map((label, i) => {
    const a = t * 1.05 + i * (TAU / 4) + 0.5;
    return { label, x: 400 + 292 * Math.cos(a), y: 290 + 106 * Math.sin(a), front: Math.sin(a) > 0, s: 0.84 + 0.2 * (Math.sin(a) + 1) / 2, k: appear(t, 0.3 + i * 0.1) };
  });
  const drawChip = (ch: (typeof chips)[number]) => scaled(c, ch.x, ch.y, ch.k * ch.s, () => chip(c, ch.label, ch.x, ch.y, 16, ch.front ? CREAM : PANEL, ch.front ? INK : cr(0.75), ch.front ? undefined : cr(0.35)));
  chips.filter(ch => !ch.front).forEach(drawChip);
  scaled(c, cx, cy, pop(t, 0.05), () => cube(c, cx, cy));
  chips.filter(ch => ch.front).forEach(drawChip);
  txt(c, "MADE WITH YOUR BRAND", 400, 534, mono(15), cr(0.55), appear(t, 0.8), "center");
};

// ---------- Buzzly Marketing ----------
const influencer: Illus = (c, t) => {
  const nodes = Array.from({ length: 16 }, (_, i) => {
    const ring = i < 6 ? 0 : 1, a = (ring ? (i - 6) / 10 : i / 6) * TAU + (ring ? 0.31 : 0);
    return { x: 400 + (ring ? 300 : 175) * Math.cos(a), y: 270 + (ring ? 200 : 122) * Math.sin(a), at: 0.4 + ring * 0.42 + (i % 5) * 0.05, i };
  });
  nodes.forEach(n => {
    const p = seg(t, n.at - 0.32, n.at, out), lit = t >= n.at;
    if (p > 0) line(c, 400, 270, lerp(400, n.x, p), lerp(270, n.y, p), lit ? rd(0.45) : cr(0.22), 2);
  });
  nodes.forEach(n => {
    const lit = t >= n.at, k = pop(t, n.at - 0.05, 0.35);
    scaled(c, n.x, n.y, k, () => {
      circle(c, n.x, n.y, 18, lit ? RED : PANEL, cr(0.5), 2);
      person(c, n.x, n.y + 3, 18, lit ? CREAM : cr(0.6));
    });
    if (lit) {
      const ph = ((t - n.at) * 0.75 + hash(n.i)) % 1;
      heart(c, n.x + 12, n.y - 26 - ph * 42, 14, rd(1 - ph));
    }
  });
  scaled(c, 400, 270, pop(t, 0), () => {
    circle(c, 400, 270, 70, PANEL);
    c.beginPath(); c.arc(400, 270, 70, -Math.PI / 2, -Math.PI / 2 + TAU * seg(t, 0.05, 0.9, out)); c.strokeStyle = RED; c.lineWidth = 7; c.stroke();
    person(c, 400, 278, 74, CREAM);
  });
  txt(c, "CREATOR", 400, 368, mono(15), cr(0.7), appear(t, 0.3), "center");
};

function tag(c: Ctx, x: number, y: number, rot: number, label: string, fill: string, color: string) {
  c.save(); c.translate(x, y); c.rotate(rot); c.font = mono(18);
  const w = c.measureText(label).width + 74, h = 56;
  c.beginPath(); c.moveTo(-w / 2 + 24, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2 + 24, h / 2); c.lineTo(-w / 2, 0); c.closePath();
  c.fillStyle = fill; c.fill(); c.strokeStyle = cr(0.9); c.lineWidth = 2; c.stroke();
  circle(c, -w / 2 + 22, 0, 6, GROUND);
  txt(c, label, 12, 7, mono(18), color, 1, "center");
  c.restore();
}
const promotions: Illus = (c, t) => {
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.2 + i / 3) % 1, a = (1 - ph) * appear(t, 0.3);
    c.beginPath(); c.arc(348, 282, 40 + ph * 170, -0.55, 0.55); c.strokeStyle = rd(a * 0.8); c.lineWidth = 4; c.stroke();
  }
  const wob = Math.sin(t * 14) * 0.03 * appear(t, 0.3), k = pop(t, 0.04);
  c.save(); c.translate(230, 300); c.rotate(-0.12 + wob); c.scale(k, k); c.globalAlpha *= clamp(k);
  box(c, -92, -22, 62, 44, 10, PANEL, cr(0.85), 3);
  box(c, -64, 20, 24, 50, 8, PANEL, cr(0.85), 3);
  c.beginPath(); c.moveTo(-30, -30); c.lineTo(112, -96); c.lineTo(112, 96); c.lineTo(-30, 30); c.closePath();
  c.fillStyle = RED; c.fill(); c.strokeStyle = cr(0.9); c.lineWidth = 3; c.lineJoin = "round"; c.stroke();
  c.beginPath(); c.ellipse(112, 0, 20, 96, 0, 0, TAU); c.fillStyle = PANEL2; c.fill(); c.strokeStyle = cr(0.9); c.stroke();
  c.restore();
  ([[590, 150, -0.08, "LAUNCH", 0.45, RED, CREAM], [636, 286, 0.06, "OPENING", 0.75, CREAM, INK], [580, 420, -0.05, "OFFER", 1.05, CREAM, INK]] as const)
    .forEach(([x, y, rot, label, at, fill, color]) => {
      scaled(c, x, y, pop(t, at), () => tag(c, x, y, rot, label, fill, color));
      const sp = seg(t, at + 0.1, at + 0.6, out);
      if (sp > 0 && sp < 1) for (let j = 0; j < 8; j++) {
        const a = j * (TAU / 8), r0 = 70 + sp * 40;
        line(c, x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6, x + Math.cos(a) * (r0 + 16), y + Math.sin(a) * (r0 + 16) * 0.6, cr(1 - sp), 3);
      }
    });
};

const instagramAds: Illus = (c, t) => {
  const ta = appear(t, 0.15);
  c.save(); c.globalAlpha *= ta;
  [124, 84, 44].forEach(r => circle(c, 200, 270, r, undefined, cr(0.22), 2));
  line(c, 200, 130, 200, 410, cr(0.12), 2); line(c, 60, 270, 340, 270, cr(0.12), 2);
  circle(c, 200, 270, 8, RED);
  txt(c, "THE RIGHT PEOPLE", 200, 440, mono(14), cr(0.6), 1, "center");
  c.restore();
  for (let i = 0; i < 16; i++) {
    const a = hash(i) * TAU, from = 230 + hash(i + 40) * 40, to = 20 + hash(i + 80) * 90;
    const p = seg(t, 0.35 + hash(i + 7) * 0.5, 1.3 + hash(i + 7) * 0.5, io), r = lerp(from, to, p);
    circle(c, 200 + Math.cos(a) * r, 270 + Math.sin(a) * r * 0.85, 6, r < 124 ? RED : cr(0.45 * ta));
  }
  c.save(); c.setLineDash([6, 8]); line(c, 336, 270, 410, 270, cr(0.3 * ta), 2); c.restore();
  const k = appear(t, 0.05, 0.5);
  c.save(); c.globalAlpha *= k; c.translate(0, (1 - k) * 60);
  box(c, 420, 18, 260, 524, 38, "#110f0f", cr(0.85), 4);
  box(c, 510, 32, 80, 14, 7, cr(0.18));
  circle(c, 452, 80, 15, RED);
  box(c, 476, 70, 92, 10, 5, cr(0.7));
  txt(c, "Sponsored", 476, 97, `400 13px ${SANS}`, cr(0.55));
  framed(c, "phone", 436, 110, 228, 252, 10, 1.05, 0.5, 0.45);
  const tap = t >= 1.38;
  box(c, 436, 374, 228, 46, 10, tap ? RED : CREAM);
  txt(c, "Learn more  →", 550, 403, `600 18px ${SANS}`, tap ? CREAM : INK, 1, "center");
  heart(c, 456, 448, 22, CREAM); bubble(c, 492, 448, 22, CREAM); plane(c, 528, 448, 22, CREAM); bookmark(c, 642, 448, 22, CREAM);
  box(c, 436, 474, 200, 9, 4, cr(0.35)); box(c, 436, 492, 140, 9, 4, cr(0.2));
  c.restore();
  const fa = seg(t, 1.0, 1.3, out) * (1 - seg(t, 1.7, 2.0));
  if (fa > 0) circle(c, lerp(660, 604, seg(t, 1.0, 1.36, io)), lerp(470, 398, seg(t, 1.0, 1.36, io)), 15, cr(0.85 * fa), ik(0.4 * fa), 2);
  const rp = seg(t, 1.38, 2.0, out);
  if (rp > 0 && rp < 1) circle(c, 604, 398, 10 + rp * 70, undefined, rd(1 - rp), 4);
};

function note(c: Ctx, x: number, y: number, rot: number, fill: string, ink: string) {
  c.save(); c.translate(x, y); c.rotate(rot);
  box(c, -56, -56, 112, 112, 6, fill);
  c.fillStyle = cr(0.35); c.fillRect(-18, -64, 36, 14);
  [[-36, -20, 64], [-36, 2, 52], [-36, 24, 38]].forEach(([lx, ly, lw]) => line(c, lx, ly, lx + lw, ly, ink, 4));
  c.restore();
}
const campaigns: Illus = (c, t) => {
  const conv = seg(t, 0.95, 1.35, io);
  ([[140, 130, -0.12], [300, 92, 0.08], [474, 118, -0.05], [640, 150, 0.1], [200, 340, 0.06], [580, 360, -0.09]] as const).forEach(([x, y, rot], i) => {
    const k = pop(t, 0.04 + i * 0.1), redNote = i === 2;
    const nx = lerp(x, 400, conv), ny = lerp(y, 270, conv), s = k * (1 - conv * 0.6);
    if (conv >= 1) return;
    c.save(); c.globalAlpha *= 1 - conv;
    scaled(c, nx, ny, s, () => note(c, nx, ny, rot * (1 - conv), redNote ? RED : CREAM, redNote ? cr(0.8) : ik(0.45)));
    c.restore();
  });
  if (t < 1.1) {
    const la = appear(t, 0.55) * (1 - seg(t, 0.9, 1.1));
    c.save(); c.setLineDash([5, 9]); c.strokeStyle = cr(0.25 * la); c.lineWidth = 2; c.beginPath();
    c.moveTo(140, 130); c.lineTo(300, 92); c.lineTo(474, 118); c.lineTo(640, 150); c.moveTo(200, 340); c.lineTo(474, 118); c.lineTo(580, 360); c.stroke(); c.restore();
  }
  const k = seg(t, 1.22, 1.6, back);
  scaled(c, 400, 270, k, () => {
    box(c, 196, 168, 408, 204, 22, CREAM);
    txt(c, "One idea,", 400, 258, `400 56px ${SERIF}`, INK, 1, "center");
    txt(c, "every feed.", 400, 318, `italic 400 56px ${SERIF}`, RED, 1, "center");
  });
  (["REEL", "POST", "STORY", "FILM"] as const).forEach((label, i) => {
    const x = 220 + i * 120, a = appear(t, 1.5 + i * 0.07);
    if (a <= 0) return;
    line(c, 400, 372, lerp(400, x, a), lerp(372, 430, a), cr(0.3 * a), 2);
    scaled(c, x, 452, a, () => chip(c, label, x, 452, 15, i === 0 ? RED : PANEL, i === 0 ? CREAM : cr(0.85), i === 0 ? undefined : cr(0.35)));
  });
};

const collaborations: Illus = (c, t) => {
  const m = seg(t, 0.15, 1.0, io);
  const lx = lerp(150, 288, m), rx = lerp(650, 512, m);
  const glow = appear(t, 1.0);
  if (glow > 0) circle(c, 400, 250, 190, rd(0.07 * glow));
  scaled(c, lx, 250, pop(t, 0), () => {
    circle(c, lx, 250, 86, RED); circle(c, lx, 250, 40, undefined, CREAM, 5); circle(c, lx, 250, 8, CREAM);
  });
  scaled(c, rx, 250, pop(t, 0.1), () => {
    box(c, rx - 80, 170, 160, 160, 32, CREAM);
    c.save(); c.translate(rx, 250); c.rotate(Math.PI / 4); box(c, -26, -26, 52, 52, 6, INK); c.restore();
  });
  scaled(c, 400, 250, pop(t, 0.95), () => txt(c, "×", 400, 278, `400 96px ${SERIF}`, CREAM, 1, "center"));
  const k = seg(t, 1.25, 1.6, out);
  if (k > 0) {
    line(c, 300, 336, 360, 408, cr(0.3 * k), 2); line(c, 500, 330, 440, 408, cr(0.3 * k), 2);
    c.save(); c.globalAlpha *= k; c.translate(0, (1 - k) * 30);
    box(c, 228, 408, 344, 72, 36, PANEL, cr(0.35), 2);
    circle(c, 268, 444, 12, RED); box(c, 286, 432, 24, 24, 7, CREAM);
    txt(c, "SHARED CAMPAIGN", 444, 450, mono(17), CREAM, 1, "center");
    c.restore();
  }
};

type Pt = [number, number];
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, u: number): Pt => {
  const v = 1 - u;
  return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]];
};
const distribution: Illus = (c, t) => {
  const devices: { a: Pt; draw: () => void }[] = [
    { a: [620, 92], draw: () => { box(c, 625, 40, 60, 104, 12, PANEL, cr(0.85), 3); box(c, 634, 56, 42, 66, 4, RED); } },
    { a: [585, 221], draw: () => {
      box(c, 590, 180, 140, 84, 8, PANEL, cr(0.85), 3); box(c, 600, 190, 120, 64, 3, cr(0.8));
      c.beginPath(); c.moveTo(575, 264); c.lineTo(745, 264); c.lineTo(756, 276); c.lineTo(564, 276); c.closePath(); c.fillStyle = cr(0.85); c.fill();
    } },
    { a: [595, 341], draw: () => { box(c, 600, 296, 116, 92, 12, PANEL, cr(0.85), 3); box(c, 612, 306, 92, 72, 4, PANEL2); playIcon(c, 660, 342, 26, RED); } },
    { a: [580, 456], draw: () => { box(c, 585, 412, 156, 88, 6, PANEL, cr(0.85), 3); box(c, 595, 422, 136, 68, 3, rd(0.85)); line(c, 663, 500, 663, 516, cr(0.85), 4); line(c, 636, 518, 690, 518, cr(0.85), 4); } },
  ];
  const src: Pt = [244, 276];
  devices.forEach((d, i) => {
    const p0 = src, p1: Pt = [380, 276], p2: Pt = [450, d.a[1]], p3 = d.a;
    const p = seg(t, 0.25 + i * 0.12, 0.85 + i * 0.12, io);
    if (p > 0) {
      c.beginPath(); c.moveTo(p0[0], p0[1]);
      for (let k = 1; k <= 40; k++) { const q = bez(p0, p1, p2, p3, (k / 40) * p); c.lineTo(q[0], q[1]); }
      c.strokeStyle = cr(0.3); c.lineWidth = 3; c.stroke();
    }
    if (p >= 1) for (let k = 0; k < 2; k++) {
      const u = (t * 0.75 + k / 2 + i * 0.13) % 1, q = bez(p0, p1, p2, p3, u);
      circle(c, q[0], q[1], 6, RED);
    }
    const at = 0.8 + i * 0.12;
    scaled(c, d.a[0] + 70, d.a[1], pop(t, at), d.draw);
  });
  scaled(c, 155, 276, pop(t, 0), () => {
    box(c, 66, 210, 178, 132, 18, PANEL, cr(0.75), 3);
    circle(c, 155, 266, 28, RED); playIcon(c, 158, 266, 24, CREAM);
    txt(c, "ONE STORY", 155, 326, mono(14), cr(0.7), 1, "center");
  });
};

// ---------- Buzzly Social Media Management ----------
const accountManagement: Illus = (c, t) => {
  const k = appear(t, 0.02, 0.45);
  c.save(); c.globalAlpha *= k; c.translate(0, (1 - k) * 40);
  box(c, 150, 26, 500, 506, 28, PANEL, cr(0.18), 2);
  circle(c, 215, 92, 40, PANEL2);
  c.beginPath(); c.arc(215, 92, 40, -Math.PI / 2, -Math.PI / 2 + TAU * seg(t, 0.2, 0.8, out)); c.strokeStyle = RED; c.lineWidth = 5; c.stroke();
  person(c, 215, 98, 44, CREAM);
  box(c, 272, 74, 150, 14, 7, cr(0.85)); box(c, 272, 98, 100, 10, 5, cr(0.35));
  [480, 540, 600].forEach(x => { box(c, x - 22, 76, 44, 12, 6, cr(0.75)); box(c, x - 18, 96, 36, 8, 4, cr(0.3)); });
  box(c, 180, 148, 300, 9, 4, cr(0.4)); box(c, 180, 166, 220, 9, 4, cr(0.25));
  const keys: PhotoKey[] = ["operator", "plan", "desk", "rig", "phone", "timeline"];
  for (let i = 0; i < 9; i++) {
    const col = i % 3, row = Math.floor(i / 3), w = 142, h = 98, x = 180 + col * (w + 7), y = 204 + row * (h + 7);
    const a = pop(t, 0.45 + i * 0.08, 0.35);
    scaled(c, x + w / 2, y + h / 2, a, () => {
      if (i === 1 || i === 6) { box(c, x, y, w, h, 6, RED); playIcon(c, x + w / 2 + 3, y + h / 2, 24, CREAM); }
      else if (i === 4) { box(c, x, y, w, h, 6, CREAM); txt(c, "“", x + 16, y + 62, `400 64px ${SERIF}`, RED); box(c, x + 54, y + 50, 70, 8, 4, ik(0.4)); }
      else framed(c, keys[i % keys.length], x, y, w, h, 6, 1.15);
    });
  }
  c.restore();
  scaled(c, 590, 34, pop(t, 1.35), () => {
    box(c, 505, 12, 172, 46, 23, RED);
    check(c, 534, 36, 18, CREAM, 3.5);
    txt(c, "MANAGED", 556, 42, mono(17), CREAM);
  });
};

const planning: Illus = (c, t) => {
  const pa = appear(t, 0.05);
  c.save(); c.globalAlpha *= pa; c.translate((1 - pa) * -40, 0);
  framed(c, "plan", 40, 80, 240, 340, 20, 1.05 + t * 0.02);
  txt(c, "THE PLAN", 40, 450, mono(14), cr(0.6));
  c.restore();
  const ka = appear(t, 0.15);
  c.save(); c.globalAlpha *= ka; c.translate(0, (1 - ka) * 30);
  box(c, 310, 60, 450, 420, 22, PANEL, cr(0.18), 2);
  txt(c, "THIS MONTH", 334, 96, mono(14), cr(0.6));
  ["M", "T", "W", "T", "F", "S", "S"].forEach((d, i) => txt(c, d, 360 + i * 58, 132, mono(13), cr(0.45), 1, "center"));
  for (let r = 0; r < 4; r++) for (let col = 0; col < 7; col++) box(c, 334 + col * 58, 148 + r * 78, 52, 70, 8, cr(0.05));
  c.restore();
  const plan: [number, number, "reel" | "post" | "story"][] = [[0, 0, "reel"], [2, 0, "post"], [4, 0, "story"], [1, 1, "post"], [3, 1, "reel"], [5, 1, "post"], [0, 2, "story"], [2, 2, "reel"], [4, 2, "post"], [6, 2, "story"], [1, 3, "reel"], [3, 3, "post"], [5, 3, "story"]];
  plan.forEach(([col, row, kind], i) => {
    const x = 334 + col * 58, y = 148 + row * 78, k = pop(t, 0.45 + i * 0.075, 0.3);
    scaled(c, x + 26, y + 35, k, () => {
      if (kind === "reel") { box(c, x + 6, y + 8, 40, 54, 8, RED); playIcon(c, x + 28, y + 35, 16, CREAM); }
      if (kind === "post") box(c, x + 6, y + 14, 40, 40, 6, CREAM);
      if (kind === "story") circle(c, x + 26, y + 35, 17, undefined, RED, 4);
    });
  });
  const la = appear(t, 1.3);
  box(c, 334, 506, 18, 18, 4, RED); txt(c, "REEL", 360, 521, mono(13), cr(0.6 * la), la);
  box(c, 430, 506, 18, 18, 4, CREAM); txt(c, "POST", 456, 521, mono(13), cr(0.6 * la), la);
  circle(c, 535, 515, 8, undefined, RED, 3); txt(c, "STORY", 552, 521, mono(13), cr(0.6 * la), la);
};

const reels: Illus = (c, t) => {
  const ka = appear(t, 0.02, 0.45);
  c.save(); c.globalAlpha *= ka; c.translate(0, (1 - ka) * 40);
  box(c, 88, 26, 254, 458, 30, "#110f0f", cr(0.85), 4);
  framed(c, "desk", 100, 38, 230, 434, 22, 1.08 + t * 0.03, 0.5, 0.5);
  box(c, 112, 452, 206 * seg(t, 0.2, 2.6, lin), 5, 2, RED);
  c.restore();
  scaled(c, 215, 92, pop(t, 0.5), () => chip(c, "THE HOOK", 215, 92, 15, CREAM, INK));
  scaled(c, 215, 400, pop(t, 1.45), () => { box(c, 128, 382, 174, 38, 8, ik(0.75)); box(c, 142, 393, 110, 7, 3, CREAM); box(c, 142, 406, 70, 7, 3, rd(0.9)); });
  const pa = appear(t, 0.1);
  c.save(); c.globalAlpha *= pa;
  box(c, 380, 70, 392, 408, 20, PANEL, cr(0.18), 2);
  txt(c, "VIDEO", 400, 124, mono(13), cr(0.55)); txt(c, "SOUND", 400, 250, mono(13), cr(0.55)); txt(c, "CAPTIONS", 400, 360, mono(13), cr(0.55));
  c.restore();
  const cut = seg(t, 0.95, 1.2, out), widths = [70, 110, 60, 88];
  let x = 400;
  widths.forEach((w, i) => {
    const a = appear(t, 0.2 + i * 0.1), shift = i >= 2 ? cut * 10 : 0, cw = i === 1 ? w - cut * 0 : w;
    c.save(); c.globalAlpha *= a; c.translate((1 - a) * 40 + shift, 0);
    box(c, x, 138, cw, 58, 6, i % 2 ? cr(0.6) : cr(0.85));
    line(c, x + 10, 152, x + cw - 10, 152, ik(0.3), 3);
    c.restore();
    x += w + 6;
  });
  const cx = 400 + 70 + 6 + 55;
  if (t > 0.9) {
    const fl = 1 - seg(t, 1.0, 1.6);
    line(c, cx + 5, 128, cx + 5, 206, rd(Math.max(fl, 0.5)), 3);
    scaled(c, cx + 5, 116, pop(t, 0.95), () => chip(c, "CUT", cx + 5, 116, 12, RED, CREAM));
  }
  const wa = seg(t, 0.4, 1.4, lin);
  for (let i = 0; i < 58; i++) {
    if (i / 58 > wa) break;
    const h = 4 + 20 * Math.abs(Math.sin(i * 0.7)) * (0.4 + 0.6 * hash(i + 3));
    c.fillStyle = rd(0.85); c.fillRect(402 + i * 6, 290 - h, 3, h * 2);
  }
  [60, 90, 50, 80].reduce((xx, w, i) => {
    scaled(c, xx + w / 2, 390, pop(t, 1.3 + i * 0.1, 0.3), () => box(c, xx, 376, w, 28, 6, cr(0.8)));
    return xx + w + 8;
  }, 400);
  const ph = 400 + 352 * seg(t, 0.2, 2.6, lin);
  line(c, ph, 110, ph, 440, RED, 3);
  c.beginPath(); c.moveTo(ph - 9, 104); c.lineTo(ph + 9, 104); c.lineTo(ph, 116); c.closePath(); c.fillStyle = RED; c.fill();
};

const photography: Illus = (c, t) => {
  const ka = appear(t, 0.02, 0.45);
  c.save(); c.globalAlpha *= ka; c.translate(0, (1 - ka) * 40);
  framed(c, "operator", 50, 50, 450, 330, 16, 1.06 + t * 0.03, 0.5, 0.45);
  for (const f of [1 / 3, 2 / 3]) { line(c, 50 + 450 * f, 50, 50 + 450 * f, 380, cr(0.16), 1.5); line(c, 50, 50 + 330 * f, 500, 50 + 330 * f, cr(0.16), 1.5); }
  brackets(c, 68, 68, 414, 294, 26, CREAM, 4);
  const blink = Math.sin(t * 7) > -0.2;
  circle(c, 92, 96, 6, rd(blink ? 1 : 0.25)); txt(c, "REC", 106, 101, mono(14), CREAM);
  txt(c, "PHOTO · VIDEO", 470, 101, mono(14), cr(0.7), 1, "right");
  c.restore();
  const f = seg(t, 0.2, 0.7, out), s = lerp(170, 96, f), fa = appear(t, 0.2);
  c.save(); c.globalAlpha *= fa; c.strokeStyle = t > 0.7 ? RED : CREAM; c.lineWidth = 3; c.strokeRect(275 - s / 2, 215 - s / 2, s, s); c.restore();
  const fl = t > 0.9 ? 1 - seg(t, 0.9, 1.3, out) : 0;
  if (fl > 0) { c.save(); rr(c, 50, 50, 450, 330, 16); c.fillStyle = `rgba(255,255,255,${0.75 * fl})`; c.fill(); c.restore(); }
  ([[624, 140, 0.09, "desk", 1.0], [668, 270, -0.07, "plan", 1.15], [610, 408, 0.05, "rig", 1.3]] as const).forEach(([x, y, rot, key, at]) => {
    const d = seg(t, at, at + 0.45, back);
    if (d <= 0) return;
    c.save(); c.globalAlpha *= clamp(d * 2); c.translate(x, lerp(y - 140, y, d)); c.rotate(rot * d);
    box(c, -76, -92, 152, 184, 6, CREAM);
    framed(c, key, -64, -80, 128, 130, 2, 1.2);
    box(c, -50, 66, 70, 7, 3, ik(0.35));
    c.restore();
  });
};

const scheduling: Illus = (c, t) => {
  scaled(c, 220, 272, pop(t, 0.02), () => {
    circle(c, 220, 272, 150, PANEL, cr(0.85), 4);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      line(c, 220 + Math.cos(a) * 130, 272 + Math.sin(a) * 130, 220 + Math.cos(a) * (i % 3 ? 120 : 110), 272 + Math.sin(a) * (i % 3 ? 120 : 110), cr(i % 3 ? 0.35 : 0.8), i % 3 ? 2 : 4);
    }
    const m = -Math.PI / 2 + t * 2.2, h = -Math.PI / 2 + 1 + t * 0.18;
    line(c, 220, 272, 220 + Math.cos(h) * 70, 272 + Math.sin(h) * 70, CREAM, 7);
    line(c, 220, 272, 220 + Math.cos(m) * 108, 272 + Math.sin(m) * 108, RED, 4);
    circle(c, 220, 272, 9, RED);
  });
  c.beginPath(); c.arc(220, 272, 168, -Math.PI / 2, -Math.PI / 2 + TAU * 0.8 * seg(t, 0.2, 2.4, lin)); c.strokeStyle = rd(0.6); c.lineWidth = 5; c.lineCap = "round"; c.stroke();
  (["MON", "WED", "FRI", "SUN"] as const).forEach((day, i) => {
    const y = 76 + i * 106, a = appear(t, 0.15 + i * 0.08);
    c.save(); c.globalAlpha *= a; c.translate((1 - a) * 50, 0);
    box(c, 420, y, 344, 86, 16, PANEL, cr(0.2), 2);
    if (i === 1) { box(c, 434, y + 13, 60, 60, 10, RED); playIcon(c, 466, y + 43, 20, CREAM); }
    else if (i === 2) box(c, 434, y + 13, 60, 60, 10, CREAM);
    else framed(c, i === 0 ? "operator" : "phone", 434, y + 13, 60, 60, 10, 1.2);
    box(c, 508, y + 22, 138, 11, 5, cr(0.75)); box(c, 508, y + 42, 96, 9, 4, cr(0.3));
    txt(c, day, 508, y + 72, mono(13), cr(0.5));
    const done = t > 0.75 + i * 0.4, k = pop(t, 0.75 + i * 0.4, 0.3);
    if (done) scaled(c, 706, y + 43, k, () => { box(c, 662, y + 29, 88, 28, 14, RED); check(c, 680, y + 43, 12, CREAM, 3); txt(c, "LIVE", 712, y + 48, mono(13), CREAM, 1, "center"); });
    else { box(c, 662, y + 29, 88, 28, 14, undefined, cr(0.35), 2); txt(c, "QUEUED", 706, y + 48, mono(12), cr(0.55), 1, "center"); }
    c.restore();
  });
};

const instagramMarketing: Illus = (c, t) => {
  const keys: PhotoKey[] = ["operator", "plan", "desk", "rig", "phone"];
  keys.forEach((key, i) => {
    const x = 160 + i * 120, k = pop(t, 0.04 + i * 0.07);
    scaled(c, x, 84, k, () => {
      const seen = i === 0 && t > 1.0;
      const g = c.createLinearGradient(x - 40, 44, x + 40, 124); g.addColorStop(0, RED); g.addColorStop(1, "#ff9a63");
      c.beginPath(); c.arc(x, 84, 40, 0, TAU); c.strokeStyle = seen ? cr(0.3) : g; c.lineWidth = 4; c.stroke();
      c.save(); c.beginPath(); c.arc(x, 84, 33, 0, TAU); c.clip(); framed(c, key, x - 33, 51, 66, 66, 0, 1.3); c.restore();
    });
  });
  if (t > 0.85 && t < 1.4) { const rp = seg(t, 0.85, 1.4, out); circle(c, 160, 84, 20 + rp * 40, undefined, cr(0.8 * (1 - rp)), 3); }
  const pa = appear(t, 0.3, 0.45);
  c.save(); c.globalAlpha *= pa; c.translate(0, (1 - pa) * 40);
  box(c, 250, 156, 300, 376, 20, PANEL, cr(0.2), 2);
  circle(c, 276, 182, 12, RED); box(c, 296, 176, 100, 10, 5, cr(0.7));
  framed(c, "timeline", 262, 204, 276, 232, 12, 1.1);
  const liked = t > 0.95, saved = t > 1.35;
  scaled(c, 284, 464, liked ? pop(t, 0.95, 0.3) : 1, () => heart(c, 284, 464, 26, liked ? RED : CREAM));
  bubble(c, 322, 464, 24, CREAM); plane(c, 358, 464, 24, CREAM);
  scaled(c, 518, 464, saved ? pop(t, 1.35, 0.3) : 1, () => bookmark(c, 518, 464, 24, saved ? RED : CREAM));
  box(c, 266, 490, 170, 9, 4, cr(0.4)); box(c, 266, 508, 110, 9, 4, cr(0.2));
  c.restore();
  ([["#reels", 136, 268, -0.06], ["#stories", 124, 400, 0.05], ["#explore", 670, 270, 0.05], ["#saved", 680, 404, -0.05]] as const).forEach(([label, x, y, rot], i) => {
    const k = pop(t, 0.6 + i * 0.1), by = Math.sin(t * 2 + i * 1.3) * 6;
    scaled(c, x, y + by, k, () => { c.save(); c.translate(x, y + by); c.rotate(rot); chip(c, label, 0, 0, 16, i % 2 ? PANEL : "transparent", CREAM, cr(0.5)); c.restore(); });
  });
};

function chat(c: Ctx, x: number, y: number, w: number, mine: boolean) {
  box(c, x, y, w, 46, 18, mine ? PANEL2 : CREAM, mine ? cr(0.3) : undefined, 2);
  box(c, x + 18, y + 14, w * 0.62, 7, 3, mine ? cr(0.6) : ik(0.5));
  box(c, x + 18, y + 27, w * 0.38, 7, 3, mine ? cr(0.3) : ik(0.25));
}
const influencerCollabs: Illus = (c, t) => {
  scaled(c, 132, 102, pop(t, 0), () => { box(c, 90, 60, 84, 84, 22, RED); circle(c, 132, 102, 18, undefined, CREAM, 4); });
  txt(c, "BRAND", 132, 170, mono(13), cr(0.6), appear(t, 0.2), "center");
  scaled(c, 668, 102, pop(t, 0.1), () => { circle(c, 668, 102, 42, CREAM); person(c, 668, 108, 48, INK); });
  txt(c, "CREATOR", 668, 170, mono(13), cr(0.6), appear(t, 0.3), "center");
  ([[0, 64, 230], [1, 122, 180], [0, 180, 254], [1, 238, 160]] as const).forEach(([from, y, w], i) => {
    const mine = from === 0, x = mine ? 200 : 600 - w, k = pop(t, 0.25 + i * 0.24, 0.32);
    scaled(c, mine ? x : x + w, y + 23, k, () => {
      chat(c, x, y, w, mine);
      if (i === 3) heart(c, x + w - 26, y + 24, 18, RED);
    });
  });
  const k = seg(t, 1.3, 1.7, out);
  if (k > 0) {
    const y0 = 316 + (1 - k) * 40;
    c.save(); c.globalAlpha *= k;
    box(c, 230, y0, 340, 222, 20, PANEL, cr(0.25), 2);
    box(c, 248, y0 + 16, 36, 36, 10, RED); circle(c, 296, y0 + 34, 18, CREAM, PANEL, 3);
    txt(c, "Brand × Creator", 326, y0 + 40, `600 16px ${SANS}`, CREAM);
    txt(c, "COLLAB", 552, y0 + 40, mono(12), RED, 1, "right");
    framed(c, "operator", 246, y0 + 66, 308, 140, 10, 1.1, 0.5, 0.35);
    c.restore();
  }
};

const growth: Illus = (c, t) => {
  const ga = appear(t, 0.02);
  c.save(); c.globalAlpha *= ga;
  [120, 200, 280, 360].forEach(y => line(c, 90, y, 710, y, cr(0.07), 2));
  line(c, 90, 440, 710, 440, cr(0.3), 2);
  txt(c, "GROWTH", 90, 44, mono(14), cr(0.6));
  c.restore();
  const N = 11;
  const pts: Pt[] = Array.from({ length: N + 1 }, (_, i) => [90 + i * (620 / N), 420 - Math.pow(i / N, 1.4) * 320 - (i > 0 && i < N ? Math.sin(i * 1.7) * 16 : 0)]);
  const r = seg(t, 0.2, 2.1, io) * N, whole = Math.floor(r);
  const path: Pt[] = pts.slice(0, whole + 1);
  if (whole < N) { const a = pts[whole], b = pts[whole + 1], f = r - whole; path.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
  if (path.length > 1) {
    c.beginPath(); c.moveTo(path[0][0], 440); path.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(path[path.length - 1][0], 440); c.closePath();
    c.fillStyle = rd(0.12); c.fill();
    c.beginPath(); path.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
    c.strokeStyle = RED; c.lineWidth = 4; c.lineJoin = "round"; c.stroke();
    const lead = path[path.length - 1];
    circle(c, lead[0], lead[1], 16, rd(0.25)); circle(c, lead[0], lead[1], 8, RED);
  }
  ([[3, "heart"], [5, "bubble"], [7, "save"], [9, "follow"]] as const).forEach(([idx, kind]) => {
    if (r < idx) return;
    const at = 0.2 + (idx / N) * 1.9, k = pop(t, at, 0.35), [x, y] = pts[idx], by = Math.sin(t * 2.4 + idx) * 4;
    scaled(c, x, y - 46 + by, k, () => {
      circle(c, x, y - 46 + by, 22, PANEL2, cr(0.3), 2);
      if (kind === "heart") heart(c, x, y - 44 + by, 22, RED);
      if (kind === "bubble") bubble(c, x, y - 46 + by, 22, RED);
      if (kind === "save") bookmark(c, x, y - 46 + by, 20, RED);
      if (kind === "follow") person(c, x, y - 44 + by, 22, RED);
    });
  });
  const count = Math.floor(seg(t, 0.3, 2.1, lin) * 18);
  for (let k = 0; k < count; k++) person(c, 104 + k * 34, 508, 26, k % 4 === 3 ? RED : cr(0.55));
};

const reporting: Illus = (c, t) => {
  const pa = appear(t, 0.02, 0.45);
  c.save(); c.globalAlpha *= pa; c.translate(0, (1 - pa) * 30);
  box(c, 40, 40, 452, 440, 22, PANEL, cr(0.18), 2);
  txt(c, "OVERVIEW", 66, 80, mono(14), cr(0.6));
  [0, 1, 2].forEach(i => circle(c, 440 + i * 14, 75, 4, cr(0.3)));
  for (let i = 0; i < 7; i++) {
    const h = (0.35 + 0.6 * hash(i + 3)) * 150 * seg(t, 0.2 + i * 0.06, 0.7 + i * 0.06, out);
    box(c, 70 + i * 36, 300 - h, 24, h, 5, i === 5 ? RED : cr(0.75));
  }
  line(c, 62, 304, 320, 304, cr(0.25), 2);
  c.beginPath(); c.arc(398, 214, 58, 0, TAU); c.strokeStyle = cr(0.12); c.lineWidth = 16; c.stroke();
  c.beginPath(); c.arc(398, 214, 58, -Math.PI / 2, -Math.PI / 2 + TAU * 0.72 * seg(t, 0.4, 1.2, out)); c.strokeStyle = RED; c.lineCap = "round"; c.stroke();
  const sp = seg(t, 0.5, 1.4, lin);
  c.beginPath();
  for (let i = 0; i <= 40 * sp; i++) { const x = 66 + i * 10, y = 420 - 30 * Math.sin(i * 0.35) - i * 0.9; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
  c.strokeStyle = cr(0.6); c.lineWidth = 3; c.stroke();
  c.restore();
  const k = seg(t, 1.0, 1.5, out);
  if (k > 0) {
    const x0 = lerp(250, 520, k), y0 = 66;
    c.save(); c.globalAlpha *= clamp(k * 1.5); c.translate(x0 + 120, y0 + 200); c.rotate(0.04 * k); c.translate(-(x0 + 120), -(y0 + 200));
    box(c, x0, y0, 240, 410, 12, CREAM);
    txt(c, "REPORT", x0 + 24, y0 + 44, mono(16), INK);
    c.fillStyle = RED; c.fillRect(x0 + 24, y0 + 58, 60, 4);
    (["Watched", "Saved", "Shared", "Next steps"] as const).forEach((label, j) => {
      const iy = y0 + 112 + j * 72, ck = pop(t, 1.4 + j * 0.15, 0.3);
      scaled(c, x0 + 38, iy - 7, ck, () => { circle(c, x0 + 38, iy - 7, 14, j === 3 ? INK : RED); if (j < 3) check(c, x0 + 38, iy - 7, 13, CREAM, 3); else txt(c, "→", x0 + 38, iy - 1, `600 16px ${SANS}`, CREAM, 1, "center"); });
      txt(c, label, x0 + 64, iy, `600 20px ${SANS}`, INK);
      box(c, x0 + 64, iy + 14, 140, 7, 3, ik(0.15));
    });
    c.restore();
  }
};

// ---------- the story ----------
export const FILM_CHAPTERS: Chapter[] = [
  {
    no: "01", name: "Buzzly Media", card: ["Buzzly", "Media"], ghost: "MEDIA", tab: "MEDIA",
    services: [
      { title: "Podcast production", copy: "Recorded conversations, produced and cut into clips for every platform.", draw: podcast },
      { title: "Celebrity and founder interviews", copy: "Founders, experts and creators on camera, telling their story in their own words.", draw: interviews },
      { title: "Original digital content", copy: "Films and stories made for Buzzly’s own brands, produced and published by us.", draw: original },
      { title: "Video production", copy: "Brand films, reels and short-form video, shot on location and cut for the feed.", draw: videoProduction },
      { title: "Branded content", copy: "Content made with a brand that people choose to watch instead of scrolling past.", draw: branded },
    ],
  },
  {
    no: "02", name: "Buzzly Marketing", card: ["Buzzly", "Marketing"], ghost: "MARKETING", tab: "MARKETING",
    services: [
      { title: "Influencer marketing", copy: "Creators who already have your audience’s trust, telling your story their way.", draw: influencer },
      { title: "Brand promotions", copy: "Launches, openings and offers, promoted with content people want to watch.", draw: promotions },
      { title: "Instagram advertising", copy: "Paid support behind the posts that are already working, in front of the right people.", draw: instagramAds },
      { title: "Creative campaigns", copy: "One clear idea carried across film, reels, posts and creators.", draw: campaigns },
      { title: "Brand collaborations", copy: "Pairing brands with Buzzly’s own media brands and creators for shared campaigns.", draw: collaborations },
      { title: "Digital content distribution", copy: "Organic and planned reach that gets strong content in front of the right people.", draw: distribution },
    ],
  },
  {
    no: "03", name: "Buzzly Social Media Management", card: ["Buzzly Social", "Media Management"], ghost: "SOCIAL", tab: "SOCIAL",
    services: [
      { title: "Complete Instagram account management", copy: "One team runs the account: plan, content, publishing, replies and reporting.", draw: accountManagement },
      { title: "Content strategy and planning", copy: "A monthly plan of themes, formats and posting rhythm, agreed before anything is made.", draw: planning },
      { title: "Reels creation and editing", copy: "Hooks, captions, sound and grade, cut for the scroll.", draw: reels },
      { title: "Photography and videography", copy: "Shoots on location at your business: the kitchen, the site, the clinic.", draw: photography },
      { title: "Content scheduling and publishing", copy: "Posts go out on time, when your audience is online.", draw: scheduling },
      { title: "Instagram marketing", copy: "Reels they finish, stories they tap, posts they save.", draw: instagramMarketing },
      { title: "Influencer collaborations", copy: "Creator partnerships behind the posts that are already working.", draw: influencerCollabs },
      { title: "Audience growth and engagement", copy: "Comments and messages answered, so followers become customers.", draw: growth },
      { title: "Performance tracking and reporting", copy: "Regular reports on what people watched, saved and shared, and what changes next.", draw: reporting },
    ],
  },
];

const INTRO = 3.6, CARD = 1.6, SCENE = 2.8, OUTRO = 3.8;
type Beat = { kind: "intro" | "card" | "scene" | "outro"; start: number; end: number; ch: number; sv: number };
const BEATS: Beat[] = [];
{
  let at = 0;
  const push = (kind: Beat["kind"], d: number, ch = -1, sv = -1) => { BEATS.push({ kind, start: at, end: at + d, ch, sv }); at += d; };
  push("intro", INTRO);
  FILM_CHAPTERS.forEach((chapter, ch) => {
    push("card", CARD, ch);
    chapter.services.forEach((_, sv) => push("scene", SCENE, ch, sv));
  });
  push("outro", OUTRO);
}
export const FILM_DURATION = BEATS[BEATS.length - 1].end;
const chapterSpan = (ch: number) => {
  const own = BEATS.filter(b => b.ch === ch);
  return { start: own[0].start, end: own[own.length - 1].end };
};
/** A frame for the posters: the middle of the Video production scene. */
export const FILM_POSTER_TIME = (() => {
  const b = BEATS.find(x => x.kind === "scene" && FILM_CHAPTERS[x.ch].services[x.sv].draw === videoProduction);
  return b ? b.start + 1.7 : 10;
})();

/** Plain-text outline of the film, in order (for notes and transcripts). */
export const FILM_TRANSCRIPT = [
  "Three verticals, one story: Media, Marketing, Social.",
  ...FILM_CHAPTERS.flatMap(ch => [`${ch.no} ${ch.name}.`, ...ch.services.map(s => `${s.title}: ${s.copy}`)]),
  "We build brands through content.",
];

// ---------- layouts ----------
type Rect = { x: number; y: number; w: number; h: number };
type Layout = {
  stage: Rect; illus: Rect;
  cap: { x: number; y: number; w: number; size: number; kicker: number; copy: number };
  bars: { x0: number; x1: number; y: number; label: number };
  mid: { x: number; y: number; size: number };
  brand: boolean;
};
const LAYOUTS: Record<FilmMode, Layout> = {
  center: {
    stage: { x: 0, y: 0, w: 1600, h: 900 }, illus: { x: 780, y: 110, w: 740, h: 560 },
    cap: { x: 110, y: 300, w: 600, size: 76, kicker: 16, copy: 24 },
    bars: { x0: 110, x1: 1490, y: 790, label: 14 }, mid: { x: 800, y: 420, size: 120 }, brand: true,
  },
  right: {
    stage: { x: 820, y: 0, w: 780, h: 900 }, illus: { x: 860, y: 96, w: 660, h: 480 },
    cap: { x: 880, y: 660, w: 620, size: 48, kicker: 14, copy: 0 },
    bars: { x0: 880, x1: 1520, y: 840, label: 12 }, mid: { x: 1200, y: 420, size: 80 }, brand: false,
  },
  portrait: {
    stage: { x: 0, y: 0, w: 720, h: 700 }, illus: { x: 64, y: 290, w: 592, h: 370 },
    cap: { x: 74, y: 160, w: 572, size: 46, kicker: 15, copy: 0 },
    bars: { x0: 74, x1: 646, y: 112, label: 12 }, mid: { x: 360, y: 330, size: 64 }, brand: false,
  },
};

// ---------- chrome ----------
function ground(c: Ctx, L: Layout, W: number, H: number, t: number) {
  c.fillStyle = GROUND; c.fillRect(0, 0, W, H);
  const s = L.stage;
  c.fillStyle = cr(0.05);
  for (let y = s.y + 18; y < s.y + s.h; y += 36) for (let x = s.x + 18; x < s.x + s.w; x += 36) c.fillRect(x - 1, y - 1, 2.4, 2.4);
  const b = L.illus, gx = b.x + b.w / 2, gy = b.y + b.h / 2, r = Math.max(b.w, b.h) * 0.7;
  const g = c.createRadialGradient(gx, gy, 0, gx, gy, r);
  g.addColorStop(0, rd(0.085 + 0.025 * Math.sin(t * 0.8))); g.addColorStop(1, rd(0));
  c.fillStyle = g; c.fillRect(gx - r, gy - r, r * 2, r * 2);
}

function chapterBars(c: Ctx, L: Layout, t: number) {
  const intro = BEATS[0].end, outroStart = BEATS[BEATS.length - 1].start;
  const a = seg(t, intro - 0.3, intro + 0.3, out) * (1 - seg(t, outroStart, outroStart + 0.5));
  if (a <= 0) return;
  const { x0, x1, y, label } = L.bars, gap = 10, total = FILM_DURATION - INTRO - OUTRO;
  let x = x0;
  c.save(); c.globalAlpha *= a;
  FILM_CHAPTERS.forEach((chapter, ch) => {
    const span = chapterSpan(ch), w = ((span.end - span.start) / total) * (x1 - x0 - gap * 2), p = raw(t, span.start, span.end);
    c.fillStyle = cr(0.16); c.fillRect(x, y, w, 3);
    c.fillStyle = t >= span.end ? cr(0.7) : RED; c.fillRect(x, y, w * p, 3);
    const live = t >= span.start && t < span.end;
    txt(c, chapter.no, x, y + 12 + label * 1.2, mono(label), live ? RED : cr(0.4));
    txt(c, chapter.tab, x + label * 2.1, y + 12 + label * 1.2, mono(label), live ? CREAM : cr(0.4));
    x += w + gap;
  });
  c.restore();
}

type Word = { s: string; em: boolean };
function wrap(c: Ctx, words: Word[], width: number, size: number): Word[][] {
  const lines: Word[][] = [[]];
  let used = 0;
  c.save();
  const space = (() => { c.font = `400 ${size}px ${SERIF}`; return c.measureText(" ").width; })();
  for (const w of words) {
    c.font = `${w.em ? "italic " : ""}400 ${size}px ${SERIF}`;
    const ww = c.measureText(w.s).width;
    if (used > 0 && used + space + ww > width) { lines.push([]); used = 0; }
    used += (used > 0 ? space : 0) + ww;
    lines[lines.length - 1].push(w);
  }
  c.restore();
  return lines;
}

function caption(c: Ctx, L: Layout, ch: number, sv: number, t: number) {
  const chapter = FILM_CHAPTERS[ch], service = chapter.services[sv], { x, y, w, size, kicker, copy } = L.cap;
  const ex = seg(t, SCENE - 0.42, SCENE, io), lift = ex * size * 0.7;
  const ka = appear(t, 0.05, 0.35) * (1 - ex);
  txt(c, chapter.no, x, y - lift, mono(kicker), RED, ka);
  txt(c, chapter.name.toUpperCase(), x + kicker * 2.3, y - lift, mono(kicker), cr(0.72), ka);
  const idx = `${String(sv + 1).padStart(2, "0")} / ${String(chapter.services.length).padStart(2, "0")}`;
  txt(c, idx, x + w, y - lift, mono(kicker), cr(0.45), ka, "right");
  const parts = service.title.split(" ");
  const words: Word[] = parts.map((s, i) => ({ s, em: i === parts.length - 1 }));
  const lines = wrap(c, words, w, size);
  let k = 0, baseline = y + size * 1.15;
  c.save(); c.font = `400 ${size}px ${SERIF}`; const space = c.measureText(" ").width; c.restore();
  for (const ln of lines) {
    let cx = x;
    for (const word of ln) {
      const font = `${word.em ? "italic " : ""}400 ${size}px ${SERIF}`;
      const a = seg(t, 0.12 + k * 0.06, 0.55 + k * 0.06, out);
      txt(c, word.s, cx, baseline + (1 - a) * size * 0.45 - lift, font, word.em ? RED : CREAM, a * (1 - ex));
      c.save(); c.font = font; cx += c.measureText(word.s).width + space; c.restore();
      k++;
    }
    baseline += size * 1.02;
  }
  if (copy > 0) {
    const ca = appear(t, 0.55, 0.45) * (1 - ex);
    c.save(); c.font = `400 ${copy}px ${SANS}`;
    const cw = w - 40, out2: string[] = [""];
    for (const word of service.copy.split(" ")) {
      const next = out2[out2.length - 1] ? `${out2[out2.length - 1]} ${word}` : word;
      if (c.measureText(next).width > cw && out2[out2.length - 1]) out2.push(word); else out2[out2.length - 1] = next;
    }
    c.restore();
    out2.forEach((s, i) => txt(c, s, x, baseline + copy * 0.9 + i * copy * 1.45 + (1 - ca) * 14 - lift, `400 ${copy}px ${SANS}`, cr(0.66), ca));
  }
}

function scene(c: Ctx, L: Layout, ch: number, sv: number, t: number) {
  const b = L.illus, s = Math.min(b.w / 800, b.h / 560), ox = b.x + (b.w - 800 * s) / 2, oy = b.y + (b.h - 560 * s) / 2;
  const e = seg(t, 0, 0.5, out), x = seg(t, SCENE - 0.42, SCENE, io);
  c.save(); c.globalAlpha = e * (1 - x); c.translate(ox, oy + (1 - e) * 46 - x * 70); c.scale(s, s);
  FILM_CHAPTERS[ch].services[sv].draw(c, t);
  c.restore();
  caption(c, L, ch, sv, t);
}

function lines2(c: Ctx, mid: Layout["mid"], t: number, a: string, b: string, lift: number, alpha: number, size = mid.size) {
  const i1 = seg(t, 0.15, 0.85, out), i2 = seg(t, 0.35, 1.05, out);
  txt(c, a, mid.x, mid.y + (1 - i1) * size * 0.35 - lift, `400 ${size}px ${SERIF}`, CREAM, i1 * alpha, "center");
  txt(c, b, mid.x, mid.y + size * 0.98 + (1 - i2) * size * 0.35 - lift, `italic 400 ${size}px ${SERIF}`, RED, i2 * alpha, "center");
}

function intro(c: Ctx, L: Layout, t: number) {
  const ex = seg(t, INTRO - 0.6, INTRO, io), lift = ex * L.mid.size * 0.9, alpha = 1 - ex, m = L.mid;
  txt(c, "BUZZLY · WHAT WE DO", m.x, m.y - m.size * 1.0 - lift, mono(Math.round(m.size * 0.15)), cr(0.55), appear(t, 0.05) * alpha, "center");
  lines2(c, m, t, "Three verticals,", "one story.", lift, alpha);
  const fs = Math.max(12, Math.round(m.size * 0.15)), gap = fs * 1.4;
  c.save(); c.font = mono(fs);
  const widths = FILM_CHAPTERS.map(ch => c.measureText(ch.tab).width + fs * 1.9);
  c.restore();
  const total = widths.reduce((s, w) => s + w, 0) + gap * 2;
  let x = m.x - total / 2;
  FILM_CHAPTERS.forEach((ch, i) => {
    const cx = x + widths[i] / 2, cy = m.y + m.size * 1.85 - lift, k = pop(t, 1.15 + i * 0.14);
    c.save(); c.globalAlpha *= alpha; scaled(c, cx, cy, k, () => chip(c, ch.tab, cx, cy, fs, i === 0 ? RED : "transparent", CREAM, i === 0 ? undefined : cr(0.45))); c.restore();
    x += widths[i] + gap;
  });
}

function card(c: Ctx, L: Layout, ch: number, t: number) {
  const s = L.stage, chapter = FILM_CHAPTERS[ch];
  const top = s.y + s.h * (1 - seg(t, 0, 0.45, io)), bottom = s.y + s.h * (1 - seg(t, CARD - 0.45, CARD, io));
  if (bottom - top <= 0.5) return;
  c.save(); c.beginPath(); c.rect(s.x, top, s.w, bottom - top); c.clip();
  c.fillStyle = RED; c.fillRect(s.x, top, s.w, bottom - top);
  const gs = Math.min(s.w / (chapter.ghost.length * 0.62), s.h * 0.42);
  c.font = `700 ${gs}px ${SANS}`; c.textAlign = "center"; c.textBaseline = "middle";
  c.strokeStyle = ik(0.22); c.lineWidth = 2;
  c.strokeText(chapter.ghost, s.x + s.w / 2 + (0.5 - t / CARD) * s.w * 0.12, s.y + s.h / 2);
  const m = L.mid, size = m.size * (chapter.card[1].length > 12 ? 0.78 : 0.95), rise = (1 - seg(t, 0.25, 0.7, out)) * size * 0.5;
  txt(c, `CHAPTER ${chapter.no} / 0${FILM_CHAPTERS.length}`, m.x, m.y - size * 0.95 + rise, mono(Math.max(12, Math.round(m.size * 0.15))), INK, 1, "center");
  txt(c, chapter.card[0], m.x, m.y + rise, `400 ${size}px ${SERIF}`, INK, 1, "center");
  txt(c, chapter.card[1], m.x, m.y + size * 0.98 + rise, `italic 400 ${size}px ${SERIF}`, CREAM, 1, "center");
  c.restore();
}

function outro(c: Ctx, L: Layout, t: number) {
  const m = L.mid, fadeOut = 1 - seg(t, OUTRO - 0.7, OUTRO, io);
  lines2(c, m, t, "We build brands", "through content.", 0, fadeOut);
  const fs = Math.max(12, Math.round(m.size * 0.14));
  txt(c, "MEDIA · MARKETING · SOCIAL MEDIA MANAGEMENT", m.x, m.y + m.size * 1.9, mono(fs), cr(0.55), appear(t, 1.0) * fadeOut, "center");
  const rl = seg(t, 0.9, 1.6, out) * fadeOut;
  c.fillStyle = RED; c.fillRect(m.x - 40 * rl, m.y + m.size * 1.42, 80 * rl, 3);
}

/** Paints the frame at film-time `t` (seconds, wraps) for `mode`, in design units. */
export function drawServicesFilm(c: Ctx, t: number, mode: FilmMode) {
  const L = LAYOUTS[mode], { w: W, h: H } = FILM_SIZES[mode];
  const time = ((t % FILM_DURATION) + FILM_DURATION) % FILM_DURATION;
  c.save();
  ground(c, L, W, H, time);
  if (L.brand) txt(c, "BUZZLY · SERVICES", 110, 104, mono(15), cr(0.45));
  const beat = BEATS.find(b => time >= b.start && time < b.end) ?? BEATS[BEATS.length - 1];
  const lt = time - beat.start;
  if (beat.kind === "intro") intro(c, L, lt);
  if (beat.kind === "scene") scene(c, L, beat.ch, beat.sv, lt);
  if (beat.kind === "outro") outro(c, L, lt);
  chapterBars(c, L, time);
  // The chapter card's red swipe passes over everything, the progress bars included.
  if (beat.kind === "card") card(c, L, beat.ch, lt);
  c.restore();
}
