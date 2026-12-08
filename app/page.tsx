import { HomeHeader, Hero, Splash } from "@/components/HomeIntro";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeContact } from "@/components/home/HomeContact";
import { ClientProof } from "@/components/home/HomeSections";
import { OurVerticals, WhatWeDo } from "@/components/home/HomeStory";
import { ResultsShowcase } from "@/components/home/ResultsShowcase";
import { results } from "@/lib/results";

export const metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Social Media & Content Agency in Hyderabad | Buzzly" },
  description: "Buzzly is a Hyderabad content studio: brand strategy, short-form video, social media and distribution under one roof, for our own ventures and ambitious brands.",
};

/**
 * Homepage, in this order: header → hero (story film behind the headline) →
 * what we do → our verticals → results → our work (the curved client carousel) → let's collaborate → footer.
 * Every CTA scrolls to the in-page form (#start-project).
 */
export default function Home() {
  return (
    <>
      <Splash />
      <div id="site">
        <HomeHeader />
        <main id="top">
          {/* The hero stays pinned while "What we do" slides up over it (see .hero-stack in design-match.css). */}
          <div className="hero-stack">
            <Hero />
            <WhatWeDo />
          </div>
          <OurVerticals />
          {/* Placeholder figures stay off the live site: the band shows in production only once lib/results.ts has real ones. */}
          {(!results.sample || process.env.NODE_ENV !== "production") && <ResultsShowcase />}
          <ClientProof />
          <HomeContact
            title={<>Let’s<br /><em>collaborate.</em></>}
            copy="Media production, a marketing campaign or social media management: tell us what you have in mind, and a person from our team will reply."
          />
        </main>
        <HomeFooter />
      </div>
    </>
  );
}
