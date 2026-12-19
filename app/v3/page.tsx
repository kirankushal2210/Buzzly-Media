import { WhatBuzzlyDoes } from "@/components/home/WhatBuzzlyDoes";
import {preload} from "react-dom";
import {Shell,Hero,Clients,Closing} from "@/components/Showcase";
import { IndustryShowcases } from "@/components/home/IndustryShowcases";
import { WhyBuzzly } from "@/components/home/WhyBuzzly";
import {industries} from "@/lib/industries";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Founder } from "@/components/home/Founder";
import { NetworkStrip } from "@/components/home/NetworkStrip";
import { Positioning } from "@/components/home/Positioning";
/** The previous homepage (V3), kept for reference: not linked and kept out of search. The live homepage is app/page.tsx. */
export const metadata={title:{absolute:"Buzzly V3 (previous homepage)"},robots:{index:false,follow:false}};
export default function HomeV3(){
 for (const {film} of industries.slice(0,2)) preload("/media/verticals/"+film+".webp",{as:"image",fetchPriority:"high"});
 return <Shell home><Hero/>
 <NetworkStrip/>
 <WhatBuzzlyDoes/>
 <FeaturedWork/>
 <IndustryShowcases/>
 <Founder/>
 <Positioning/>
 <Clients/>
 <WhyBuzzly/>
 <Closing/></Shell>
}
