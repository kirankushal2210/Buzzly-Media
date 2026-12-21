import Link from "@/components/Link";
import {pageMetadata} from "@/lib/page-metadata";
import {Shell,Clients,Closing,Reel} from "@/components/Showcase";
import {industries} from "@/lib/industries";
import {work} from "@/components/v4/content";
export const metadata = pageMetadata("Our Work", "Explore Buzzly Media’s productions, podcasts, short films, and brand channels across food, healthcare, and real estate.", "/work");
export default function Work(){
 return <Shell><section className="v-section v-page"><h1>Our <em>work.</em></h1><p>Productions, podcasts, and channel series built by Buzzly Media across food, healthcare, and real estate.</p>
 <nav className="v-actions">{industries.map(i=><Link className="v-outline" key={i.slug} href={"/"+i.slug}>{i.name.replace(/^Buzzly /,"")}</Link>)}</nav></section>
 {industries.map(item=><section className="v-section v-split" key={item.slug} id={item.slug}><Reel item={item}/><div><h2>{item.headline}</h2><p>{item.copy}</p><p>{item.idea}</p><Link className="v-button" href={"/"+item.slug}>Explore {item.name} ↗</Link></div></section>)}
 <section className="v-section"><h2>Featured <em>productions.</em></h2><div className="v-work-grid">{work.map(item=><figure key={item.poster}>
  {/* eslint-disable-next-line @next/next/no-img-element -- supplied local artwork */}
  <img src={item.poster} alt={item.title} loading="lazy"/>
  <figcaption><span>{item.title}</span><small>{item.field}</small></figcaption></figure>)}</div></section>
 <Clients/><Closing/></Shell>
}