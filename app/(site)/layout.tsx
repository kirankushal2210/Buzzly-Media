import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

/** Every public page: skip link, sticky header, page, footer. Styles: app/site.css. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bm">
      <a className="bm-skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
