/* Shared layout for generated OpenGraph images (rendered by next/og / satori: inline styles only). Colours: app/site.css tokens. */
export const ogSize = { width: 1200, height: 630 };

export function OgCard({ eyebrow, title, accentLine }: { eyebrow: string; title: string; accentLine?: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f4efe8", color: "#141019", padding: "64px 72px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, background: "linear-gradient(135deg,#ffc01e,#f59300)", display: "flex", alignItems: "center", justifyContent: "center", color: "#1b0a26", fontSize: 34, fontWeight: 800 }}>b</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -2 }}>buzzly</div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 4, color: "#9a5b07" }}>MEDIA</div>
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#9a5b07" }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: title.length > 40 ? 76 : 92, lineHeight: 1, letterSpacing: -4, fontWeight: 800, maxWidth: 1040 }}>{title}</div>
        {accentLine && <div style={{ marginTop: 18, fontSize: title.length > 40 ? 72 : 88, color: "#b06f12", fontStyle: "italic", fontFamily: "serif", letterSpacing: -2 }}>{accentLine}</div>}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 22, color: "#45404c" }}>Building brands through content.</span>
        <span style={{ display: "flex", background: "#1b0a26", color: "#fbf7fd", borderRadius: 999, padding: "14px 26px", fontSize: 20, fontWeight: 600 }}>Every company can be a media company</span>
      </div>
    </div>
  );
}
