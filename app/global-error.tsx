"use client";

/* Last-resort boundary for errors in the root layout itself. It replaces the whole document, so styles are inline. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#f4efe8", color: "#141019", fontFamily: "system-ui, sans-serif", padding: 24 }}>
        <main role="alert" style={{ maxWidth: 640 }}>
          <h1 style={{ fontFamily: "system-ui, sans-serif", fontWeight: 800, letterSpacing: "-0.04em", fontSize: "clamp(48px, 9vw, 96px)", lineHeight: 0.95, margin: "20px 0" }}>We dropped the reel.</h1>
          <p style={{ color: "#45404c", fontSize: 18, lineHeight: 1.5 }}>The site hit an unexpected problem. Please try again.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <button type="button" onClick={() => reset()} style={{ background: "#1b0a26", color: "#fbf7fd", border: 0, borderRadius: 999, padding: "14px 24px", fontWeight: 700, cursor: "pointer" }}>Try again</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the router may be unavailable here; force a full reload */}
            <a href="/" style={{ color: "#141019", background: "#fff", borderRadius: 999, padding: "14px 24px", fontWeight: 600, textDecoration: "none" }}>Return Home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
