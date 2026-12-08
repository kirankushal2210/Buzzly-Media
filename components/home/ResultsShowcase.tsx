"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { results } from "@/lib/results";

/**
 * The results band between Our verticals and Client Confessions: one client account's numbers set big on dark,
 * slowly moving silk, then the clients we are working with. Figures come from lib/results.ts. While they are still
 * samples the page only renders this band outside production (app/page.tsx), so placeholder numbers never go live.
 *
 * Motion (styles: .rs-* in app/design-match.css), no libraries: each block counts up from zero the first time it
 * comes into view (the headline and its bars, the stacked figures, the growth row), and the client tiles fade in one
 * after another. The page HTML carries the final numbers; reduced motion shows them straight away.
 */
const COUNT_MS = 1700;
const BLOCKS = 3;

const ease = (t: number) => 1 - Math.pow(1 - t, 4);
const grouped = (n: number) => Math.round(n).toLocaleString("en-US");
/** 66.4K, 2.5M; under 100K stays a full number (51,837) unless `always` is set. */
function compact(n: number, always = false) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1e5 || (always && n >= 1e3)) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return grouped(n);
}

/**
 * The ground: dark silk whose folds drift slowly, drawn by a tiny WebGL shader at half resolution (soft by design).
 * Runs only while the section is on screen; one still frame with reduced motion; the CSS gradient shows if WebGL is missing.
 */
const SILK_SHADER = `precision mediump float;
uniform vec2 r; uniform float t;
float h(vec2 p){
  return sin(p.x*1.5+p.y*.8+t*.32+sin(p.y*.9+t*.11)*1.2)*.5
       + sin(p.x*.6-p.y*1.7+t*.24+1.3)*.36
       + sin(p.x*2.4+p.y*1.9-t*.2+sin(p.x*1.1-t*.13)*1.6)*.16;
}
void main(){
  vec2 q=gl_FragCoord.xy/r; vec2 p=gl_FragCoord.xy/r.y*2.1; float e=.012;
  float dx=(h(p+vec2(e,0.))-h(p-vec2(e,0.)))/e, dy=(h(p+vec2(0.,e))-h(p-vec2(0.,e)))/e;
  vec3 n=normalize(vec3(-dx*.42,-dy*.42,1.)); vec3 l=normalize(vec3(-.45,.62,.66));
  float d=clamp(dot(n,l),0.,1.); float s=pow(clamp(dot(reflect(-l,n),vec3(0.,0.,1.)),0.,1.),10.);
  float c=.055+d*.085+s*.075;
  c*=.72+.4*smoothstep(1.25,.15,length(q-vec2(.5,.55)));
  gl_FragColor=vec4(c*.97,c,c*.985,1.);
}`;

function ResultsSilk() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!canvas || !gl) return;
    const shader = (type: number, source: string) => { const sh = gl.createShader(type)!; gl.shaderSource(sh, source); gl.compileShader(sh); return sh; };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, SILK_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(program, "r");
    const uT = gl.getUniformLocation(program, "t");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;
    const size = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * 0.5)), h = Math.max(1, Math.round(canvas.clientHeight * 0.5));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(uR, w, h);
    };
    const draw = (now: number) => {
      frame = 0;
      size();
      gl.uniform1f(uT, still ? 8 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.on = "";
      if (visible && !still) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    draw(performance.now());
    const onResize = () => { if (!frame) frame = requestAnimationFrame(draw); };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); window.removeEventListener("resize", onResize); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={ref} className="rs-silk" aria-hidden="true" />;
}

export function ResultsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState<number[]>(() => Array(BLOCKS).fill(1));
  const [clientsIn, setClientsIn] = useState(true);
  const { headline, stats, growth, clients } = results;
  const multiple = headline.from.value > 0 ? headline.to.value / headline.from.value : 0;

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = [...node.querySelectorAll<HTMLElement>("[data-count]")];
    const tiles = node.querySelector<HTMLElement>(".rs-clients");
    const starts: (number | null)[] = blocks.map(() => null);
    let frame = 0;
    let watching = true;

    // Everything below the fold starts at zero and waits for its turn.
    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.88;
    setProgress(blocks.map(block => (below(block) ? 0 : 1)));
    blocks.forEach((block, i) => { if (!below(block)) starts[i] = -Infinity; });
    if (tiles && below(tiles)) setClientsIn(false);

    const tick = (now: number) => {
      frame = 0;
      setProgress(blocks.map((_, i) => (starts[i] == null ? 0 : starts[i] === -Infinity ? 1 : Math.min(1, (now - (starts[i] as number)) / COUNT_MS))));
      if (starts.some(start => start != null && start !== -Infinity && now - start < COUNT_MS)) frame = requestAnimationFrame(tick);
    };
    const check = () => {
      if (!watching) return;
      const now = performance.now();
      let started = false;
      blocks.forEach((block, i) => { if (starts[i] == null && !below(block)) { starts[i] = now; started = true; } });
      if (tiles && !below(tiles)) setClientsIn(true);
      if (started && !frame) frame = requestAnimationFrame(tick);
      if (starts.every(start => start != null) && (!tiles || !below(tiles))) { watching = false; window.removeEventListener("scroll", check); }
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => { window.removeEventListener("scroll", check); if (frame) cancelAnimationFrame(frame); };
  }, []);

  const [head, side, row] = progress.map(ease);

  return (
    <section ref={ref} className="rs" aria-labelledby="results-title">
      <h2 id="results-title" className="sr-only">Results</h2>
      <ResultsSilk />

      <div className="rs-top">
        <div className="rs-head" data-count>
          <p className="rs-big" aria-label={`${compact(headline.to.value, true)} ${headline.label}, ${multiple.toFixed(1).replace(/\.0$/, "")} times ${headline.from.when}`}>
            <span aria-hidden="true">{compact(headline.to.value * head, true)}</span>
            {multiple > 0 && <sup className="rs-x" aria-hidden="true">{(multiple * head).toFixed(1).replace(/\.0$/, "")}×</sup>}
          </p>
          <p className="rs-head-label">{headline.label}</p>
          <dl className="rs-bars">
            {[headline.from, headline.to].map((point, i) => (
              <div key={point.when} className={i ? "rs-bar is-now" : "rs-bar"}>
                <dt>{point.when}</dt>
                <dd>
                  <span className="rs-track"><i style={{ "--w": (point.value / headline.to.value) * head } as CSSProperties} /></span>
                  <span className="rs-bar-value">{compact(point.value, true)}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="rs-caption"><strong>{results.caption}</strong> {results.source}</p>
        </div>

        <ul className="rs-stats" data-count>
          {stats.map(stat => (
            <li key={stat.label}>
              <strong aria-label={compact(stat.value)}><span aria-hidden="true">{compact(stat.value * side)}</span></strong>
              <span className="rs-label">{stat.label}</span>
              {stat.note && <small>{stat.note}</small>}
            </li>
          ))}
        </ul>
      </div>

      <ul className="rs-growth" data-count>
        {growth.map(item => (
          <li key={item.label}>
            <strong aria-label={`plus ${grouped(item.percent)} percent`}>
              <span aria-hidden="true"><sup>+</sup>{grouped(item.percent * row)}<sup>%</sup></span>
            </strong>
            <span className="rs-label">{item.label}</span>
            {item.note && <small>{item.note}</small>}
          </li>
        ))}
      </ul>

      {clients.length > 0 && (
        <div className="rs-clients" data-in={clientsIn || undefined}>
          <p>Clients we are working with</p>
          <ul>
            {clients.map((client, i) => (
              <li key={client.name} style={{ "--k": i } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element -- client logo, sized by CSS */}
                {client.logo ? <img src={client.logo} alt={client.name} loading="lazy" decoding="async" /> : <span className="rs-wordmark">{client.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
