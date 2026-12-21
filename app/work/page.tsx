import Link from "@/components/Link";
import {pageMetadata} from "@/lib/page-metadata";
import {Shell,Clients,Closing,Reel} from "@/components/Showcase";
import {industries} from "@/lib/industries";
export const metadata = pageMetadata("Our Work", "Explore Buzzly’s clients and content concepts for restaurants, healthcare professionals and real estate businesses.", "/work");
export default function Work(){
 return <Shell><section className="v-section v-page"><h1>Our <em>work.</em></h1><p>Explore what a story could look like on your channel. These short films illustrate ideas for food, healthcare and property businesses.</p>
 <nav className="v-actions">{industries.map(i=><Link className="v-outline" key={i.slug} href={"/"+i.slug}>{i.name.replace(/^Buzzly /,"")}</Link>)}</nav></section>
 {industries.map(item=><section className="v-section v-split" key={item.slug} id={item.slug}><Reel item={item}/><div><h2>{item.headline}</h2><p>{item.idea}</p><a className="v-button" href={"/"+item.slug}>Explore {item.name} ↗</a></div></section>)}
 <Clients/><Closing/></Shell>
}