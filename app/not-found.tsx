import type { Metadata } from "next";
import Link from "@/components/Link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="bm">
      <Header />
      <main id="main" className="bm-status">
        <div className="bm-wrap">
          <p className="bm-eyebrow">404</p>
          <h1 className="bm-h1">This page is <em>off air.</em></h1>
          <p className="bm-lede">The link may be old, or the page has moved. Our site has a new structure, so start from one of these.</p>
          <div className="bm-actions">
            <Link className="bm-btn" href="/">Home</Link>
            <Link className="bm-btn is-white" href="/what-we-do">What we do</Link>
            <Link className="bm-btn is-white" href="/industries">Industries</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
