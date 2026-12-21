import styles from "./Founder.module.css";

const brands = [
  { name: "Telugu Aromas", followers: "36.6K", handle: "telugu_aromas", avatar: "/media/clients/telugu-aromas-profile.png" },
  { name: "Pakka Telangana", followers: "50.7K", handle: "pakkka_telangana", avatar: "/media/clients/pakka-telangana.webp" },
  { name: "Telangana Dhaba", followers: "23.9K", handle: "telanganadhaba", avatar: "/media/clients/telangana-dhaba.png" },
];

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Founder() {
  return (
    <section id="founder" className={styles.band} aria-labelledby="founder-heading">
      <div className={styles.layout}>
        <div className={styles.portrait}>
          {/* eslint-disable-next-line @next/next/no-img-element -- supplied local portrait */}
          <img
            src="/media/founder/WhatsApp%20Image%202026-12-15%20at%204.35.14%20PM.jpeg"
            alt="Aravind, founder of Buzzly Media, speaking into a microphone"
            width={720}
            height={1280}
            loading="lazy"
          />
        </div>
        <div className={styles.copy}>
          <h2 id="founder-heading">THE FOUNDER</h2>
          <blockquote>
            “I grew my own restaurant brands through content. Now we build that same reach for business owners.”
          </blockquote>
          <p>Buzzly started inside real businesses, not an agency deck. Before building Buzzly Media, Aravind built and scaled Telugu Aromas, Pakka Telangana, and Telangana Dhaba organically through consistent, story-led content.</p>
          <p><strong>Aravind</strong> — Founder, Buzzly Media</p>
          <div className={styles.brands}>
            {brands.map(({ name, followers, handle, avatar }) => (
              <a key={handle} className={styles.card} href={`https://www.instagram.com/${handle}/`}
                target="_blank" rel="noopener noreferrer">
                <span className={styles.avatar} data-brand={handle} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- supplied local brand mark */}
                  <img src={avatar} alt="" loading="lazy" />
                </span>
                <span className={styles.profile}>
                  <strong className={styles.handle}>@{handle}<span aria-hidden="true">↗</span></strong>
                  <span className={styles.brandName}>{name}</span>
                  <span className={styles.followers}><b>{followers}</b> followers</span>
                  <span className={styles.instagram}><InstagramIcon /> Instagram</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
