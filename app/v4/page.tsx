import type { Metadata } from "next";
import { BuzzlyLogo } from "@/components/BuzzlyLogo";
import s from "./v4.module.css";

/**
 * Buzzly V4, in progress at /v4. The live homepage ("/", V3) is untouched; V3 is also kept as the git tag `v3`.
 * Nothing links here and it is kept out of search. V4 shares no section components or styles with V3.
 */
export const metadata: Metadata = {
  title: { absolute: "Buzzly V4 (in progress)" },
  robots: { index: false, follow: false },
};

export default function V4() {
  return (
    <main className={s.page}>
      <BuzzlyLogo variant="horizontal" theme="light" size="lg" />
      <h1 className={s.title}>We build brands through content.</h1>
      <p className={s.sub}>Ours and everyone else’s</p>
    </main>
  );
}
