import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/blocks";
import { bookingUrl, contactEmail, responsePromise, whatsappDisplay, whatsappLink } from "@/lib/site";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Book a call",
  description: `Tell Buzzly about your business. We’ll come back with a plan for your channels within ${responsePromise}.`,
};

const next = [
  { title: "We read it", copy: "A person from our team reads every enquiry. No bots, no sales sequence." },
  { title: "We come back with a plan", copy: `Within ${responsePromise}: what we’d build for your channels, and where to start.` },
  { title: "We talk it through", copy: "A short call to see if it fits, then a scope and price for your business." },
];

export default function Contact() {
  const whatsapp = whatsappLink();
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Book a call", path: "/contact" }])} />
      <PageHero
        top
        eyebrow="Book a call"
        title={<>Let’s build your <em>audience.</em></>}
        lede={`Tell us about your business. We’ll come back with a plan for your channels within ${responsePromise}.`}
        aside={<div className="bm-formcard is-raised" id="enquire"><EnquiryForm /></div>}
      >
        <ol className="bm-steps is-list">
          {next.map(step => <li key={step.title} className="bm-step"><h2 className="bm-h3">{step.title}</h2><p>{step.copy}</p></li>)}
        </ol>
        {(contactEmail || whatsapp || bookingUrl) && (
          <div className="bm-actions">
            {bookingUrl && <a className="bm-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer">Pick a time</a>}
            {whatsapp && <a className="bm-btn is-white" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {whatsappDisplay}</a>}
            {contactEmail && <a className="bm-btn is-white" href={`mailto:${contactEmail}`}>{contactEmail}</a>}
          </div>
        )}
      </PageHero>
    </>
  );
}
