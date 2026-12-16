"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/Link";
import { InViewVideo } from "@/components/InViewVideo";
import { industries, mediaPath } from "@/lib/industries";
import "./industry-films.css";

export function IndustryFilms() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="verticals" aria-labelledby="industry-title" className="industry-films">
      <div className="industry-heading">
        <h2 id="industry-title">Our <em>verticals.</em></h2>
        <p>Coming soon <span>Buzzly Money &amp; Buzzly Tech</span></p>
      </div>
      <div className="industry-panels">
        {industries.map(item => {
          const poster = mediaPath(item.film) + ".webp";
          return (
            <Link key={item.slug} href={"/" + item.slug}
              className={"industry-panel industry-" + item.slug}
              onPointerEnter={event => { if (event.pointerType === "mouse") setActive(item.slug); }}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(item.slug)}
              onBlur={() => setActive(null)}>
              <div className="industry-media" aria-hidden="true" style={{backgroundImage: "url(" + poster + ")"}}>
                {active === item.slug && <InViewVideo src={mediaPath(item.film) + ".mp4"} poster={poster} />}
              </div>
              <ArrowUpRight aria-hidden="true" />
              <div className="industry-text">
                <h3>
                  {item.name.startsWith("Buzzly ")
                    ? <><span>Buzzly</span> {item.name.replace(/^Buzzly /, "")}</>
                    : <>Food Stories <span className="is-sub">by Aravind</span></>}
                </h3>
                <p>{item.slug === "properties" ? "For builders and real estate agents." : item.intro}</p>
              </div>
              {item.slug === "properties" && <small>AI concept</small>}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
