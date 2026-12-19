import Link from "@/components/Link";
import {SiteHeader} from "@/components/SiteHeader";
import {HomeFooter} from "@/components/home/HomeFooter";
import { IndustryFilms as Verticals } from "@/components/home/IndustryFilms";
import {Background} from "@/components/Film";
import {discovery,mediaPath,type Industry} from "@/lib/industries";
import {clientLogos} from "@/lib/clients";
import {ArrowUpRight} from "lucide-react";
import {approvedProjects,type Project} from "@/lib/projects";
import {InnerShell} from "@/components/v4/Chrome";
import type {ReactNode} from "react";
import mobile from "./home/mobileHomepage.module.css";
import theme from "./siteTheme.module.css";

/** `home` is the previous homepage (/v3), which keeps its own header, footer and colours. */
export function Shell({children,home=false}:{children:ReactNode;home?:boolean}){
 if(!home) return <InnerShell><main className="v3">{children}</main></InnerShell>;
 return <div id="top" className={mobile.shell+" "+theme.site}><SiteHeader variant="home"/><main className="v3">{children}</main><HomeFooter variant="interior"/></div>
}
export function Actions(){
 return <div className="v-actions"><Link className="v-button" href="/work">Explore Our Work <ArrowUpRight size={18}/></Link><Link className="v-outline" href={discovery}>Book a Discovery Call</Link></div>
}
export { Verticals };
export function Approach(){
 return <section className="v-section v-split"><h2>How we <em>work.</em></h2>
 <ol>{[
 ["Find the question","We listen to what customers ask your team and plan stories around the questions that keep coming up."],
 ["Make the show","We write, film and edit. One conversation can become a recurring show, a short clip or a live event."],
 ["Run your channels","We publish and promote the work on your channels, then use what people watch, share and ask to shape the next shoot."]
 ].map(([title,copy])=><li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
}
export function Closing(){
 return <section className="v-end"><h2>Let’s build <em>your brand.</em></h2><Link href={discovery}>Book a Discovery Call ↗</Link></section>
}
export function ProjectMedia({project}:{project:Project}){
 return <figure>
 {project.video ? <video controls playsInline preload="none" poster={project.poster} src={project.video} aria-label={project.client}>
 {project.captions && <track kind="captions" srcLang="en" src={project.captions}/>}</video> :
 <a href={project.original}>
 {/* eslint-disable-next-line @next/next/no-img-element -- supplied video poster */}
 <img loading="lazy" width="640" height="360" style={{width:"100%",height:"auto"}} src={project.poster} alt={project.client}/></a>}
 <figcaption>{project.client}<a href={project.original}>Original post ↗</a></figcaption>
 </figure>
}
export function Reel({item}:{item:Industry}){
 const projects=approvedProjects.filter(project=>project.industry===item.slug);
 if(projects.length) return <div>{projects.map(project=><article key={project.slug}>
 <ProjectMedia project={project}/><p>{project.description}</p>
 {project.story && <Link href={"/work/"+project.slug}>Read the project story ↗</Link>}
 </article>)}</div>;
 return <figure><video controls playsInline preload="none" poster={mediaPath(item.film)+".webp"} src={mediaPath(item.film)+".mp4"} aria-label={item.name} style={item.slug==="food"?{objectFit:"contain"}:undefined}/>
 <figcaption><Link href={"/"+item.slug}>{item.name} ↗</Link><small>{item.slug==="properties"?"AI concept · fictional property":item.slug==="food"?"Food Stories by Aravind":"Illustrative footage"}</small></figcaption></figure>
}
export function Clients(){
 return <section className="v-section v-clients"><h2>Brands that <em>we work with.</em></h2><div className="v-logos">{clientLogos.map(c=><div key={c.logo} style={{background:c.background}}>
 {/* eslint-disable-next-line @next/next/no-img-element -- existing optimized logo assets */}
 <img src={c.logo} loading="lazy" alt={c.name}/></div>)}</div></section>
}
export function VerticalPage({item}:{item:Industry}){
 return <Shell><section className="v-section v-page"><h1>{item.name}<em>.</em></h1><p>{item.intro}</p></section>
 <section className="v-section v-split"><Reel item={item}/><div><h2>{item.headline}</h2><p>{item.copy}</p><h3>A show idea</h3><p>{item.idea}</p>
 <Link className="v-button" href={"/contact?industry="+item.slug+"#lead-form"}>Book a Discovery Call ↗</Link></div></section><Approach/><Verticals/><Closing/></Shell>
}
export function Hero(){
 return <section className={"v-hero "+mobile.hero}><Background/>
 <div className="v-story"><h1>We build brands<br/> through content.</h1><em>Ours and everyone else’s</em><Actions/></div>
 </section>
}
