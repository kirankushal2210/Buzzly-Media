import Link from "@/components/Link";
import { Arrow } from "@/components/site/Icons";
import { Contrast, Engines, Enquiry, FirstStory, FounderBand, IndustryCards, ReelStack, Steps } from "@/components/site/blocks";

export const metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Buzzly Media | Content ecosystems for businesses in Hyderabad" },
  description: "Buzzly Media builds distribution for businesses through content: on our own industry channels for food, real estate and healthcare, and on the YouTube, Instagram and LinkedIn channels we build for your brand and your founders.",
};

/**
 * Homepage, following the reference mockup (11 Dec 2026):
 * hero → not an ad agency → three engines → industry channels → how it works →
 * founder branding → our first story → enquiry. Copy: lib/media.ts.
 */
export default function Home() {
  return (
    <>
      <section className="bm-hero" aria-labelledby="hero-title">
        <div className="bm-wrap bm-hero-grid">
          <div className="bm-hero-copy">
            <p className="bm-eyebrow">A business media and distribution company</p>
            <h1 className="bm-h1" id="hero-title"><span className="bm-line">We don’t rent</span>{" "}<span className="bm-line">attention.</span>{" "}<em>We build it.</em></h1>
            <p className="bm-lede">Buzzly builds distribution for businesses through content: on our own industry channels, and on the YouTube, Instagram and LinkedIn channels we build for your brand and your founders.</p>
            <div className="bm-actions">
              <Link className="bm-btn" href="/contact?need=ecosystem">Build my channels <Arrow /></Link>
              <a className="bm-btn is-white" href="#how-it-works">See how it works</a>
            </div>
          </div>
          <ReelStack />
        </div>
      </section>
      <Contrast />
      <Engines />
      <section className="bm-section is-cream is-flush-top" aria-label="Our industry channels">
        <div className="bm-wrap"><IndustryCards /></div>
      </section>
      <Steps />
      <FounderBand />
      <FirstStory />
      <Enquiry />
    </>
  );
}
