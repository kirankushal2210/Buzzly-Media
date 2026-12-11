import type { Metadata } from "next";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { Arrow } from "@/components/site/Icons";
import { CtaBand, FirstStory, PageHero } from "@/components/site/blocks";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work: how Buzzly builds audiences",
  description: "Buzzly started by building its own restaurant brand. Client case studies are published only with permission and real numbers.",
};

/**
 * Proof page. Shows only what is real: Buzzly's own restaurant brand. Client case
 * studies appear only with the client's permission and verified numbers.
 */
export default function Work() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/work" }])} />
      <PageHero eyebrow="Work" title={<>Proof, not <em>promises.</em></>} lede="We report every client on distribution, not output: how much audience they own now compared with when they started. Case studies go up here only with the client’s permission and real numbers." />
      <FirstStory />
      <section className="bm-section is-white" aria-labelledby="next-title">
        <div className="bm-wrap">
          <div className="bm-empty">
            <h2 className="bm-h3" id="next-title">Client case studies are on their way</h2>
            <p>Our first client ecosystems are being built now. Each case study will show the channels, the programs and the before-and-after numbers, once the client has agreed to share them.</p>
            <div className="bm-actions is-center">
              <Link className="bm-btn" href="/contact">Be one of the first <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title={<>Want to see the playbook <em>for your business?</em></>} copy="Tell us where your channels are today. We’ll come back with a plan." />
    </>
  );
}
