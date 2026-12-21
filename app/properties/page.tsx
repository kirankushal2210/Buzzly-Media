import {pageMetadata} from "@/lib/page-metadata";
import {VerticalPage} from "@/components/Showcase";
import {industries} from "@/lib/industries";
const item=industries[2];
export const metadata = pageMetadata(item.name, item.copy, "/properties");
export default function Page(){return <VerticalPage item={item}/>}
