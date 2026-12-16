import Link from "@/components/Link";
import { ArrowUpRight } from "lucide-react";
import "./network-strip.css";

const active = [
  { name: "Food Stories by Aravind", href: "/food", detail: "Food & hospitality" },
  { name: "Buzzly Health", href: "/health", detail: "Healthcare" },
  { name: "Buzzly Homes", href: "/properties", detail: "Real estate" },
];

export function NetworkStrip() {
  return <section className="network-strip" aria-label="Buzzly industry verticals">
    <div className="network-strip-heading">Where stories <br/>take shape<span aria-hidden="true">.</span></div>
    <div className="network-strip-links">
      {active.map(item => <Link key={item.href} href={item.href}>
        <span>{item.name}<small>{item.detail}</small></span>
        <ArrowUpRight size={19} aria-hidden="true" />
      </Link>)}
    </div>
    <p className="network-strip-soon">Next: <span>Finance</span> and <span>Tech</span> <small>Coming soon</small></p>
  </section>;
}
