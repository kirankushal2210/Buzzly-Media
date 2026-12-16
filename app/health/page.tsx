import {pageMetadata} from "@/lib/page-metadata";
import {VerticalPage} from "@/components/Showcase";
import {industries} from "@/lib/industries";
const item=industries[1];
export const metadata = pageMetadata(item.name, item.copy, "/health");
export default function Page(){return <VerticalPage item={item}/>}
