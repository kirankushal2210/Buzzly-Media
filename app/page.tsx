import { WhatBuzzlyDoes } from "@/components/home/WhatBuzzlyDoes";
import {preload} from "react-dom";
import {Shell,Hero,Clients,Closing} from "@/components/Showcase";
import { IndustryShowcases } from "@/components/home/IndustryShowcases";
import { WhyBuzzly } from "@/components/home/WhyBuzzly";
import {industries} from "@/lib/industries";
import {siteDescription,siteTitle} from "@/lib/site";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Founder } from "@/components/home/Founder";
import { NetworkStrip } from "@/components/home/NetworkStrip";
import { Positioning } from "@/components/home/Positioning";
export const metadata={alternates:{canonical:"/"},title:{absolute:siteTitle},description:siteDescription};
export default function Home(){
 for (const {film} of industries.slice(0,2)) preload("/media/verticals/"+film+".webp",{as:"image",fetchPriority:"high"});
 return <Shell home><Hero/>
 <NetworkStrip/>
 <WhatBuzzlyDoes/>
 <Positioning/>
 <IndustryShowcases/>
 <Founder/>
 <FeaturedWork/>
 <Clients/>
 <WhyBuzzly/>
 <Closing/></Shell>
}
