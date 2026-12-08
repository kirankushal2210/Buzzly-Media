import { Reveal } from "@/components/Reveal";
import { clientLogos, publishedWins, type ClientLogo, type ClientWin } from "@/lib/clients";
import { ClientCurve } from "@/components/home/ClientCurve";
import type { ReactNode } from "react";

/** One client's before → after as a card for the corridor walls. */
function ConfessionCard({ win, tone }: { win: ClientWin; tone: number }) {
  const [from, to] = win.story.shift;
  return (
    <span className={`corridor-card corridor-confession tone-${tone}`}>
      <span className="corridor-field">{win.field}</span>
      <span className="corridor-shift"><s>{from}</s><em>{to}</em></span>
      <span className="corridor-company">{win.company}</span>
    </span>
  );
}

/** The curve needs about this many cards to fill the screen without gaps. */
const MIN_CARDS = 10;

/** One client's logo on its own card, centred with room around it. */
function LogoCard({ client }: { client: ClientLogo }) {
  return (
    <span className="corridor-card corridor-logo" style={client.background ? { background: client.background } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a logo inside a CSS 3D scene, sized by CSS */}
      <img src={client.logo} alt="" loading="lazy" decoding="async" />
    </span>
  );
}

/**
 * Client Confessions and Wins as a curved carousel: client before → after
 * story cards and the logos of clients we work with (lib/clients.ts) curve in from the right edge,
 * flatten out in the centre and fade away round the left, with the headline
 * above and the caption below (components/home/ClientCurve.tsx).
 * Stories stay in the page text for screen readers and search.
 */
export function ClientProof() {
  // every real story and every logo, alternating while both last; the round repeats until the curve is full
  const round: ((pass: number) => ReactNode)[] = [];
  for (let i = 0; i < Math.max(publishedWins.length, clientLogos.length); i++) {
    if (i < publishedWins.length) round.push(pass => <ConfessionCard key={`s${pass}-${i}`} win={publishedWins[i]} tone={i % 4} />);
    if (i < clientLogos.length) round.push(pass => <LogoCard key={`l${pass}-${i}`} client={clientLogos[i]} />);
  }
  const deck: ReactNode[] = [];
  for (let pass = 0; round.length && (pass === 0 || deck.length < MIN_CARDS); pass++) deck.push(...round.map(card => card(pass)));

  return (
    <Reveal className="clientproof curve-section" id="clients" aria-labelledby="clients-title">
      <div className="curve-head">
        <h2 id="clients-title">Client <em>Confessions</em><br />and Wins.</h2>
      </div>
      <ClientCurve items={deck} />
      <ul className="sr-only">
        {publishedWins.map(win => (
          <li key={win.company}>{win.company}: {win.story.before} {win.story.move} {win.story.after}</li>
        ))}
        <li>Clients we are working with: {clientLogos.map(client => client.name).join(", ")}.</li>
      </ul>
    </Reveal>
  );
}

const mechanics = [
  { tag: "Repurpose", title: "One idea, cut for every feed.", copy: "One clear idea becomes a film, short reels, images and posts, each made for the place it will be watched rather than resized from another." },
  { tag: "Consistency", title: "Steady beats loud.", copy: "Publishing regularly on one clear subject builds an audience that comes back, so every new piece starts with people the brand has already earned." },
  { tag: "Participation", title: "Let people join in.", copy: "Content that invites people to reply, share or make their own version spreads through them, not just to them." },
  { tag: "Creators", title: "Borrow trust, then earn it.", copy: "Working with creators and communities puts a brand in front of people who already trust the person speaking." },
  { tag: "Test, then boost", title: "Prove it, then push it.", copy: "We watch what people actually watch, save and share, and only then put paid support behind it." },
  { tag: "Ownership", title: "Keep the relationship.", copy: "Every post gives interested people a simple next step, a message, a visit, an enquiry, so attention becomes a relationship the brand owns." },
];

const LOOP_CENTRE = 160;
const LOOP_RADIUS = 118;
const LOOP_SECONDS = 12;

/** Six nodes around a circle; each lights up as the red sweep passes it. */
function ContentLoop() {
  const step = LOOP_SECONDS / mechanics.length;
  return (
    <div className="content-loop" aria-hidden="true">
      <svg viewBox="0 0 320 320">
        <circle className="loop-track" cx={LOOP_CENTRE} cy={LOOP_CENTRE} r={LOOP_RADIUS} />
        <g className="loop-sweep"><path d="M160 42 A118 118 0 0 1 262.2 101" /></g>
        {mechanics.map((item, index) => {
          const angle = (index / mechanics.length) * Math.PI * 2 - Math.PI / 2;
          const round = (value: number) => Math.round(value * 100) / 100;
          const x = round(LOOP_CENTRE + LOOP_RADIUS * Math.cos(angle));
          const y = round(LOOP_CENTRE + LOOP_RADIUS * Math.sin(angle));
          const labelX = round(LOOP_CENTRE + (LOOP_RADIUS + 28) * Math.cos(angle));
          const labelY = round(LOOP_CENTRE + (LOOP_RADIUS + 28) * Math.sin(angle) + 4);
          // The sweep starts between nodes 1 and 2, so node 2 lights first.
          const delay = -(((1 - index + mechanics.length) % mechanics.length) * step);
          return (
            <g className="loop-node" key={item.tag} style={{ animationDelay: `${delay}s` }}>
              <circle cx={x} cy={y} r={6} />
              <text x={labelX} y={labelY} textAnchor="middle">0{index + 1}</text>
            </g>
          );
        })}
        <text className="loop-centre" x={LOOP_CENTRE} y={154} textAnchor="middle">Every round</text>
        <text className="loop-centre is-em" x={LOOP_CENTRE} y={186} textAnchor="middle">teaches the next.</text>
      </svg>
    </div>
  );
}

export function ContentLine() {
  return (
    <Reveal className="contentline wrap" id="content">
      <div className="contentline-lead">
        <h2>Content is the<br /><em>distribution.</em></h2>
        <p>The biggest social-first media companies did not start by buying reach. They built audiences with content, then brought brands and products to the people already watching. The same mechanics can work for one business.</p>
        <ContentLoop />
      </div>
      <ol className="mechanics">
        {mechanics.map((item, index) => (
          <li key={item.tag}>
            <span className="mechanic-no">0{index + 1}</span>
            <span className="mechanic-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </li>
        ))}
        <li className="mechanics-close">
          <p>What people respond to shapes the next idea. That loop is how a brand grows through content, and it is how we work with every brand we build.</p>
          <a href="#start-project" className="cta">Start a Project ↗︎</a>
        </li>
      </ol>
    </Reveal>
  );
}
