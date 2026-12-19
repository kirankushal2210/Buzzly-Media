import { V4Home } from "@/components/v4/V4Home";
import { siteDescription, siteTitle } from "@/lib/site";

/** The homepage (V4, live since 19 Dec 2026). The previous homepage is kept at /v3 and as the git tag `v3`. */
export const metadata = { alternates: { canonical: "/" }, title: { absolute: siteTitle }, description: siteDescription };

export default function Home() {
  return <V4Home />;
}
