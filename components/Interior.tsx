import { InnerShell } from "@/components/v4/Chrome";

export function Interior({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <InnerShell>
      <main className="interior"><section className="interior-hero"><h1>{title}</h1>{intro && <p className="interior-intro">{intro}</p>}</section>{children}</main>
    </InnerShell>
  );
}
