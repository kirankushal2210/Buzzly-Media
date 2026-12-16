import {pageMetadata} from "@/lib/page-metadata";
import {Shell,Actions,Approach,Verticals,Closing} from "@/components/Showcase";
export const metadata = pageMetadata("About Buzzly Media", "Meet the media company behind business stories in food, healthcare and property.", "/about");
export default function About(){
 return <Shell><section className="v-section v-page"><h1>About <em>Buzzly.</em></h1><p>We’re a media company for business owners. A question at a clinic, a conversation in a kitchen or a walk through a neighbourhood can be the start of a series on your own channel.</p><Actions/></section>
 <section className="v-section v-split"><div className="v-camera"/><div><h2>Who’s <em>watching?</em></h2><p>Start with the person choosing a restaurant, looking for a specialist or comparing homes. What would they want to see before they call you?</p><p>We build a publishing plan around those moments, from the first script to the next conversation on Instagram.</p></div></section><section id="founder" className="v-section"><h2>The <em>founder.</em></h2><p>Aravind — Founder, Buzzly Media.</p></section><Approach/><Verticals/><Closing/></Shell>
}