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
    intro: "The business stories behind food, restaurants, and kitchens in Hyderabad.",
    reelCaption: "Inside Hyderabad kitchens, plates, and local food culture.",
    ideas: [
      ["Food Stories", "Restaurant founders, kitchens, and openings across Hyderabad."],
      ["Doctor’s Plate", "Aravind cooks alongside nutritionists to explore food and health."],
    ],
  },
  health: {
    title: "Buzzly Health",
    intro: "Everything about health under one roof, led by local doctors and specialists.",
    reelCaption: "Clear conversations turning everyday patient questions into short episodes.",
    ideas: [
      ["The Doctor Next Door", "A local specialist explains one condition in depth each week."],
      ["60-Second Doctor & Myth or Fact", "Daily clear answers and viral health forwards checked by a doctor."],
    ],
  },
  properties: {
    title: "Buzzly Homes",
    intro: "Everything about real estate under one roof for builders and homebuyers.",
    reelCaption: "Project walkthroughs showing the home, light, and neighbourhood.",
    ideas: [
      ["Site Visit", "Weekly project walkthroughs covering layout, construction, and surroundings."],
      ["Locality Report Card & Document Doctor", "Schools, water, traffic, pricing, RERA, and title checks explained clearly."],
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
                <Link className="industry-secondary" href={"/contact?industry=" + item.slug}>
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
              badge="Channel preview"
            />
          </article>
        );
      })}
    </section>
  );
}
