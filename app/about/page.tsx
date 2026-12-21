import {pageMetadata} from "@/lib/page-metadata";
import {Shell,Actions,Approach,Verticals,Closing} from "@/components/Showcase";
import {aboutUs} from "@/components/v4/content";
export const metadata = pageMetadata("About Buzzly Media", "Meet Buzzly Media, a Hyderabad media company building content channels for food, healthcare and real estate businesses.", "/about");
export default function About(){
 return <Shell><section className="v-section v-page"><h1>About <em>us.</em></h1>{aboutUs.paragraphs.map(text=><p key={text}>{text}</p>)}<Actions/></section>
 <section className="v-section v-split"><div className="v-camera"/><div><h2>Built for <em>businesses.</em></h2><p>Buzzly Media works with restaurants, hospitals, clinics, and real estate developers across Hyderabad to build media channels customers trust.</p><p>Our team manages strategy, scripting, on-location filming, editing, and social publishing across food, healthcare, and property.</p></div></section><section id="founder" className="v-section"><h2>The <em>founder.</em></h2><p>Aravind is the Founder of Buzzly Media. Before starting Buzzly, he built and grew Telugu Aromas, Pakka Telangana, and Telangana Dhaba through consistent video and storytelling.</p></section><Approach/><Verticals/><Closing/></Shell>
}