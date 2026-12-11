import Link from "@/components/Link";
import { BuzzlyMark } from "@/components/BuzzlyLogo";

/** Hexagon mark + "buzzly MEDIA" wordmark (reference mockup). */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="bm-logo" href="/" aria-label="Buzzly Media, home" onClick={onClick}>
      <BuzzlyMark size={34} />
      <span className="bm-logo-word" aria-hidden="true">buzzly<small>MEDIA</small></span>
    </Link>
  );
}
