/**
 * Jump to the top of the page with no animation. The site sets
 * `scroll-behavior: smooth` on <html>, which would otherwise turn a reset into
 * a visible glide; switching it off for one call keeps the jump instant in
 * every browser (older Safari rejects `behavior: "instant"`).
 */
export function scrollToTopNow() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

// Set by <Link> just before it opens another page; the next page reads it once (app/template.tsx).
let freshPage = false;
let pendingScrollId: string | null = null;
let activeTargetId: string | null = null;
let restoreTimer = 0;

/** Schedules scrolling to a section id after navigating to another page without putting a #hash in the URL. */
export function scheduleSectionScroll(id: string) {
  pendingScrollId = id;
  activeTargetId = id;
}

/** Smooth scrolling back on (the site's CSS default), once the new page has settled. */
function restoreSmoothScroll() {
  window.clearTimeout(restoreTimer);
  document.documentElement.style.removeProperty("scroll-behavior");
}

/**
 * Marks that the next page should open at its top (or at its #anchor) instantly, not glide there.
 * Smooth scrolling stays off from the click until the new page has settled, so no scroll the router makes
 * on the way can turn into a visible glide; a timer puts it back if the navigation never completes.
 */
export function markFreshPage() {
  freshPage = true;
  document.documentElement.style.scrollBehavior = "auto";
  window.clearTimeout(restoreTimer);
  restoreTimer = window.setTimeout(restoreSmoothScroll, 4000);
}

/** Puts a page that <Link> just opened at its #anchor, scheduled section, or its top. Back/forward keeps the browser's own scroll. */
export function settleFreshPage() {
  if (!freshPage) return;
  freshPage = false;
  const scheduledId = pendingScrollId;
  pendingScrollId = null;
  if (scheduledId) activeTargetId = scheduledId;
  const settle = () => {
    const id = scheduledId || decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
  };
  settle();
  // Once more after the first paint, in case the router scrolled after this page mounted; then glide again.
  requestAnimationFrame(() => requestAnimationFrame(() => { settle(); restoreSmoothScroll(); }));
  if (scheduledId) window.setTimeout(() => { activeTargetId = null; }, 300);
}

/** True when the URL points at an in-page anchor or a cross-page scroll target was scheduled. */
export function hasAnchorTarget() {
  if (pendingScrollId || activeTargetId) return true;
  const id = decodeURIComponent(window.location.hash.slice(1));
  return Boolean(id && document.getElementById(id));
}
