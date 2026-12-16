import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { Interior } from "@/components/Interior";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/structured-data";
import { sceneBySlug, scenePath, scenes, verticalNames } from "@/lib/scenes";

export function generateStaticParams() { return scenes.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const scene = sceneBySlug(slug);
  if (!scene) return { title: "What we do" };
  return {
    title: `${scene.label} · ${verticalNames[scene.vertical]}`,
    description: scene.intro,
    alternates: { canonical: scenePath(scene) },
    openGraph: { images: [{ url: scene.photo, width: 900, height: 720 }] },
  };
}

/**
 * One scene from the homepage clapperboard, opened: what it is, what it includes, and a way to start.
 * Built from the sub-company page's sections (.company-detail-*); content lives in lib/scenes.ts.
 */
export default async function ScenePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scene = sceneBySlug(slug);
  if (!scene) notFound();
  const vertical = verticalNames[scene.vertical];
  const siblings = scenes.filter(other => other.slug !== scene.slug && other.vertical === scene.vertical);
  const others = scenes.filter(other => other.vertical !== scene.vertical);

  return (
    <Interior title={scene.label} intro={scene.intro}>
      <JsonLd data={breadcrumbs([{ name: "What we do", path: "/#what-we-do" }, { name: scene.label, path: scenePath(scene) }])} />
      <section className="company-detail-film scene-detail-photo">
        {scene.video ? (
          <video controls playsInline preload="metadata" poster={scene.poster ?? scene.photo} src={scene.video} aria-label={scene.label} style={{ objectFit: "contain", background: "#100e0e" }} />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element -- a fixed 900×720 photo, the page's opening picture */
          <img src={scene.photo} alt="" width={900} height={720} fetchPriority="high" decoding="async" />
        )}
        <span>{vertical.toUpperCase()}</span>
      </section>
      <section className="company-detail-story">
        <div>
          <h2>{scene.headline[0]}<br /><em>{scene.headline[1]}</em></h2>
          <p>{scene.story}</p>
        </div>
      </section>
      <section className="company-detail-how" aria-labelledby="scene-includes-title">
        <div>
          <h2 id="scene-includes-title">{scene.includesTitle}</h2>
          <ul>
            {scene.includes.map(item => <li key={item.title}><strong>{item.title}:</strong> {item.copy}</li>)}
          </ul>
          <p>
            <Link href={`/contact?interest=${scene.interest}#lead-form`}>{scene.cta} ↗︎</Link>
            <Link href={`/#vertical-${scene.vertical}`}>See {vertical} on the homepage ↗︎</Link>
          </p>
        </div>
      </section>
      <section className="company-detail-next">
        <span>MORE FROM {vertical.toUpperCase()}</span>
        {siblings.map(other => <Link key={other.slug} href={scenePath(other)}>{other.label}<span>↗︎</span></Link>)}
        <span className="scene-detail-also">ALSO WHAT WE DO</span>
        {others.map(other => <Link key={other.slug} href={scenePath(other)}>{other.label}<span>↗︎</span></Link>)}
        <Link className="company-detail-back" href="/#what-we-do">← Back to what we do</Link>
      </section>
    </Interior>
  );
}
