import {pageMetadata} from "@/lib/page-metadata";
import {notFound} from "next/navigation";
import {approvedProjects} from "@/lib/projects";
import {Shell,ProjectMedia,Closing} from "@/components/Showcase";

type Props = {params:Promise<{slug:string}>};
async function getStory({params}:Props){
 const {slug}=await params;
 const project=approvedProjects.find(item=>item.slug===slug && item.story);
 if(!project) notFound();
 return project;
}
export async function generateMetadata(props:Props){
 const item=await getStory(props);
 return pageMetadata(item.client, item.description, "/work/"+item.slug);
}
export default async function ProjectPage(props:Props){
 const item=await getStory(props);
 return <Shell><section className="v-section v-page"><h1>{item.client}</h1><p>{item.description}</p></section>
 <section className="v-section v-split"><ProjectMedia project={item}/><p>{item.story}</p></section><Closing/></Shell>
}