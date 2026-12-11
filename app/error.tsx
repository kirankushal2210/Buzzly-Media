"use client";

import { useEffect } from "react";
import Link from "@/components/Link";

/** Catches runtime errors below the root layout, so one broken section never takes down the site. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Buzzly page error", error);
  }, [error]);

  return (
    <div className="bm">
      <main id="main" className="bm-status" role="alert">
        <div className="bm-wrap">
          <p className="bm-eyebrow">Something went wrong</p>
          <h1 className="bm-h1">We dropped <em>the take.</em></h1>
          <p className="bm-lede">Something went wrong while loading this page. Try again, or head back home.</p>
          {error.digest && <p className="bm-small bm-gap">Reference: {error.digest}</p>}
          <div className="bm-actions">
            <button className="bm-btn" type="button" onClick={() => reset()}>Try again</button>
            <Link className="bm-btn is-white" href="/">Home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
