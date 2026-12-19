"use client";

import { useLayoutEffect, type ReactNode } from "react";
import Link from "@/components/Link";
import { ticker } from "./content";
import s from "./v4.module.css";
import inner from "./inner.module.css";

const nav = [["#verticals", "Channels"], ["#why", "Why Buzzly"], ["#business", "For businesses"], ["#founder", "Founder"]];

/** The reference page's logo lockup: gold hexagon mark, "buzzly" in white, "media" in gold. */
function Logo({ home, id }: { home: boolean; id: string }) {
  const art = (
    <>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#e09a1f" /></linearGradient></defs>
        <path d="M20 2.5l15.2 8.75v17.5L20 37.5 4.8 28.75v-17.5z" fill={`url(#${id})`} />
        <rect x="12" y="10" width="4.6" height="20" rx="2.3" fill="#1b0829" />
        <circle cx="22.3" cy="23.2" r="6.8" fill="#1b0829" />
        <path d="M20.6 20.1l5 3.1-5 3.1z" fill="#f2b23a" />
      </svg>
      <span><b>buzzly</b><small>media</small></span>
    </>
  );
  return home
    ? <a className={s.logo} href="#top" aria-label="Buzzly Media, back to top">{art}</a>
    : <Link className={s.logo} href="/" aria-label="Buzzly Media home">{art}</Link>;
}

/** Ticker and header. On the homepage the menu scrolls; everywhere else it opens the homepage at that section. */
export function TopBar({ home = false }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <>
      <div className={s.tick} aria-hidden="true">
        <div>{[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => <span key={i}>{item}</span>)}</div>
      </div>
      <div className={s.header} role="banner">
        <div className={s.wrap}>
          <Logo home={home} id="v4-gold-top" />
          <nav aria-label="Primary">
            {nav.map(([href, label]) => <Link key={href} href={base + href}>{label}</Link>)}
            <Link className={`${s.btn} ${s.fill}`} href={home ? "#contact" : "/contact"}>Feature your business</Link>
          </nav>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <div className={s.footer} role="contentinfo">
      <div className={s.wrap}>
        <Logo home={home} id="v4-gold-foot" />
        <span>Telugu’s industry media network · Hyderabad</span>
        <nav aria-label="Footer">
          <Link href={`${base}#verticals`}>Channels</Link><Link href={`${base}#business`}>For businesses</Link>
          <Link href={home ? "#contact" : "/contact"}>Contact</Link>
          {!home && <><Link href="/work">Work</Link><Link href="/clients">Clients</Link><Link href="/team">Team</Link></>}
          <Link href="/about">About</Link><Link href="/insights">Insights</Link><Link href="/careers">Careers</Link>
          <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link>
        </nav>
      </div>
    </div>
  );
}

/** Frame for every page except the homepage, V3, the portal and admin: V4's header and footer, and its look (inner.module.css). */
export function InnerShell({ children }: { children: ReactNode }) {
  // These pages are always dark, also when reached by a link from V3 in light mode (app/layout.tsx covers the first load).
  useLayoutEffect(() => { document.documentElement.dataset.theme = "dark"; }, []);
  return (
    <div className={inner.site} id="top">
      <div className={`${s.page} ${inner.chrome}`}><TopBar /></div>
      {children}
      <div className={`${s.page} ${inner.chrome}`}><SiteFooter /></div>
    </div>
  );
}
