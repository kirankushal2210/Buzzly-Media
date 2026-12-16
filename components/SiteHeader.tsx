"use client";
import Link from "@/components/Link";
import {BuzzlyLogo} from "@/components/BuzzlyLogo";
import {HeaderWire} from "@/components/HeaderWire";
import {MobileNav} from "@/components/MobileNav";
import {ThemeToggle} from "@/components/ThemeToggle";
import {primaryNav} from "@/lib/site";
import {usePathname} from "next/navigation";
import {ArrowUpRight} from "lucide-react";

export function SiteHeader({variant}:{variant:"home"|"interior"}){
 const path=usePathname();
 return <>
  <HeaderWire variant={variant}/>
  <header className={"v-header "+variant}>
   <Link href="/" className="v-brand"><span aria-hidden="true"><BuzzlyLogo variant="horizontal" theme="dark" size="md"/></span><span className="sr-only">Buzzly Media home</span></Link>
   <nav aria-label="Primary">{primaryNav.map(item=><Link key={item.href} href={item.href} aria-current={!item.href.includes("#") && path===item.href?"page":undefined}>{item.label}</Link>)}</nav>
   <ThemeToggle showLabel={false}/><Link className="v-button" href="/contact">Feature your business <ArrowUpRight size={18} aria-hidden="true"/></Link><MobileNav contactHref="/contact"/>
  </header>
 </>;
}
