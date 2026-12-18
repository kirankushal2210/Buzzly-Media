"use client";

import { ShortsPlayer } from "./ShortsPlayer";
import Link from "@/components/Link";
import { industries, mediaPath, type IndustryItem } from "@/lib/industries";
import "./industry-showcases.css";

interface StoryCopy {
  title: string;
  intro: string;
  reelCaption: string;
  ideas: readonly [string, string][];
}

const stories: Record<IndustryItem["slug"], StoryCopy> = {
  food: {
    title: "Food Stories by Aravind",
    intro: "Give diners a reason to visit before they’ve even seen the menu.",
    reelCaption: "Inside Hyderabad kitchens, plates, and local food culture.",
    ideas: [
      ["Kitchen films", "Follow a signature dish from the morning market to the first order."],
      ["Chef interviews", "Meet the person behind the recipe and hear how it made the menu."],
    ],
  },
  health: {
    title: "Buzzly Health",
    intro: "Turn the questions patients bring to your clinic into a series they can follow.",
    reelCaption: "Clear conversations turning everyday patient questions into short episodes.",
    ideas: [
      ["Street interviews", "Ask people in a park what they’ve always wanted to ask a surgeon."],
      ["Doctor Q&As", "Bring those questions to a specialist and film one answer per reel."],
    ],
  },
  properties: {
    title: "Buzzly Homes",
    intro: "Help buyers picture an ordinary day in a home they haven’t visited yet.",
    reelCaption: "AI concept walkthroughs showing the home, light, and neighbourhood.",
    ideas: [
      ["Home tours", "Walk through a flat with an agent as the afternoon light moves from room to room."],
      ["Neighbourhood walks", "Time the walk from the front door to the nearest market."],
    ],
  },
};

function YouTubeGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="4" width="22" height="16" rx="5" fill="currentColor" />
      <path d="M10 8L16 12L10 16Z" fill="var(--reel-ink)" />
    </svg>
  );
}

export function IndustryShowcases() {
  return (
    <section className="industry-reels" id="verticals" aria-label="Our verticals">
      {industries.map((item) => {
        const story = stories[item.slug];

        return (
          <article key={item.slug} aria-labelledby={"showcase-" + item.slug}>
            <div className="industry-script">
              <h2 id={"showcase-" + item.slug}>{story.title}</h2>
              <p>{story.intro}</p>
              <dl>
                {story.ideas.map(([format, example]) => (
                  <div key={format}>
                    <dt>{format}</dt>
                    <dd>{example}</dd>
                  </div>
                ))}
              </dl>

              <div className="industry-links">
                {item.youtubeUrl ? (
                    <a className="industry-primary" href={item.youtubeUrl} target="_blank" rel="noopener noreferrer">
                      <YouTubeGlyph /> Watch on YouTube
                    </a>
                ) : (
                    <button className="industry-primary" type="button" disabled title="YouTube channel link coming soon">
                      <YouTubeGlyph /> Watch on YouTube
                    </button>
                )}
                <Link className="industry-secondary" href={"/contact?industry=" + item.slug + "#lead-form"}>
                  Request a call
                </Link>
              </div>
            </div>

            <ShortsPlayer
              src={item.slug === "health"
                ? "/media/verticals/WhatsApp Video 2026-12-15 at 4.04.49 PM.mp4"
                : mediaPath(item.film) + ".mp4"}
              poster={item.slug === "health" ? undefined : mediaPath(item.film) + ".webp"}
              ambientPoster={mediaPath(item.film) + ".webp"}
              handle={item.slug === "food" ? "@foodstoriesbyaravind" : item.slug === "properties" ? "@buzzlyhomes" : "@buzzly" + item.slug}
              title={story.reelCaption}
              badge={item.slug === "properties" ? "AI concept footage" : "Illustrative footage"}
            />
          </article>
        );
      })}
    </section>
  );
}
