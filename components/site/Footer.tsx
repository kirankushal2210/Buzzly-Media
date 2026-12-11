import Link from "@/components/Link";
import { Logo } from "@/components/site/Logo";
import { SocialIcon } from "@/components/SocialIcon";
import { footerNav, socialChannels } from "@/lib/site";
import { industries, tagline } from "@/lib/media";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bm-footer">
      <div className="bm-wrap">
        <div className="bm-footer-top">
          <div className="bm-footer-brand">
            <Logo />
            <p>{tagline} A content ecosystem company for businesses in healthcare, real estate and food.</p>
            <Link className="bm-btn is-gold bm-footer-cta" href="/contact">Book a call <span className="bm-arrow" aria-hidden="true">→</span></Link>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>{footerNav.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Industry channels</h2>
            <ul>{industries.map(industry => <li key={industry.slug}><Link href={`/industries/${industry.slug}`}>{industry.name}</Link></li>)}</ul>
            <h2 className="bm-footer-gap">Follow</h2>
            <ul className="bm-footer-social">
              {socialChannels.map(channel => (
                <li key={channel.label}>
                  {channel.href
                    ? <a href={channel.href} target="_blank" rel="noopener noreferrer"><SocialIcon name={channel.label} />{channel.label}</a>
                    : <span className="bm-footer-soon">{channel.label} <small>(coming soon)</small></span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bm-footer-bottom">
          <p>© {year} Buzzly Media. Hyderabad, India.</p>
          <nav aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
        </div>
      </div>
    </footer>
  );
}
