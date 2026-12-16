import {pageMetadata} from "@/lib/page-metadata";
import {VerticalPage} from "@/components/Showcase";
import {industries} from "@/lib/industries";
const item=industries[0];
export const metadata = pageMetadata(item.name, item.copy, "/food");
export default function Page(){return <VerticalPage item={item}/>}
