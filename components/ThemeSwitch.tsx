"use client";

import { useEffect, useSyncExternalStore } from "react";
import { applyTheme, readMode } from "@/components/ThemeToggle";
import { THEME_STORAGE_KEY, type ResolvedTheme } from "@/lib/theme";
import s from "./ThemeSwitch.module.css";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const currentTheme = (): ResolvedTheme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/**
 * The public site's light switch: left is light (sun), right is dark (moon).
 * Until the visitor uses it the theme follows their clock (lib/theme.ts); after that their choice is kept.
 * The knob is placed by <html data-theme> in CSS, so it is right on first paint, before React starts.
 */
export function ThemeSwitch({ label, className = "" }: { label?: string; className?: string }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "dark" as const);

  useEffect(() => {
    const sync = () => applyTheme(readMode(), true);
    const onStorage = (event: StorageEvent) => { if (event.key === THEME_STORAGE_KEY) sync(); };
    const timer = window.setInterval(sync, 60_000);
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const flip = () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* storage blocked: lasts for this page only */ }
    applyTheme(next, true);
  };

  return (
    <button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" className={`${s.switch} ${className}`.trim()} onClick={flip}>
      <span className={s.track} aria-hidden="true">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
        <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
        <i />
      </span>
      {label && <span>{label}</span>}
    </button>
  );
}
