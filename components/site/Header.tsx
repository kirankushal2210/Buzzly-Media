"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/Link";
import { Logo } from "@/components/site/Logo";
import { primaryNav } from "@/lib/site";
import { tagline } from "@/lib/media";

/** Sticky header: logo, the four sections, "Book a call". Below 920px the links move into a full-screen sheet. */
export function Header() {
  const pathname = usePathname();
  // The sheet is open only on the page where it was opened, so navigating (links, back button) closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean | ((current: boolean) => boolean)) =>
    setOpenOn(current => ((typeof value === "function" ? value(current === pathname) : value) ? pathname : null));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and listen for Escape while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenOn(null); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  // The sheet is a sibling of <header>, not a child: the header's backdrop-filter would make it the
  // containing block for the sheet's position: fixed, squeezing the sheet into the header bar.
  return (
    <>
    <header className={`bm-header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="bm-wrap bm-header-inner">
        <Logo onClick={close} />
        <nav className="bm-nav" aria-label="Primary">
          {primaryNav.map(item => (
            <Link key={item.href} className="bm-nav-link" href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
          ))}
          <Link className="bm-btn is-sm" href="/contact">Book a call</Link>
        </nav>
        <button className="bm-menu-btn" type="button" aria-expanded={open} aria-controls="bm-sheet" onClick={() => setOpen(value => !value)}>
          <span aria-hidden="true"><i /><i /></span>{open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
      <div id="bm-sheet" className={`bm-sheet${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {primaryNav.map(item => (
            <Link key={item.href} href={item.href} onClick={close} aria-current={isActive(item.href) ? "page" : undefined}>
              {isActive(item.href) ? <em>{item.label}</em> : item.label}
            </Link>
          ))}
        </nav>
        <Link className="bm-btn is-block" href="/contact" onClick={close}>Book a call</Link>
        <p className="bm-sheet-meta">{tagline}</p>
      </div>
    </>
  );
}
