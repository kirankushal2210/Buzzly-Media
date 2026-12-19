import type { Metadata } from "next";
import { V4Home } from "./V4Home";

/**
 * Buzzly V4, in progress at /v4. The layout follows the owner's reference page ("Buzzly Media website.html"), in the
 * site's current colours and type, with the V3 homepage text. The live homepage ("/", V3) is untouched; V3 is also
 * kept as the git tag `v3`. Nothing links here and it is kept out of search.
 */
export const metadata: Metadata = {
  title: { absolute: "Buzzly V4 (in progress)" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <V4Home />;
}
