import { InteriorHeader } from "@/components/InteriorHeader";
import { HomeFooter } from "@/components/home/HomeFooter";

export function InteriorFooter() {
  return <HomeFooter variant="interior" />;
}

export function Interior({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return <div className="interior">
    <InteriorHeader />
    <main id="top"><section className="interior-hero"><h1>{title}</h1>{intro && <p className="interior-intro">{intro}</p>}</section>{children}</main>
    <InteriorFooter />
  </div>;
}
