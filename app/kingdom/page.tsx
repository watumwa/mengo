import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, Landmark, MapPin, Sprout, Store, Factory, Handshake, Building2, UsersRound } from "lucide-react";
import { Shell } from "../components";
import { realPhotos } from "../realPhotos";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { KingdomHeritageHero } from "./KingdomHeritageHero";
import styles from "./kingdom-showcase.module.css";

export const metadata: Metadata = {
  title: "The Kingdom of Buganda | Mengo Chamber of Commerce Limited",
  description: "Explore Buganda's heritage, traditional leadership, institutions, Masaza and economic landscape, and the Chamber's role in uplifting livelihoods.",
};

const stories = [
  { title: "History & Heritage", description: "Explore the royal sites, traditions and history of Buganda.", caption: "Twekobe Palace, Mengo — Kateregga1, CC BY-SA 4.0 (display crop).", image: { ...realPhotos.palaceLocal, fallbackSources: ["https://upload.wikimedia.org/wikipedia/commons/b/be/Twekobe.jpg"] }, href: "/kingdom/history" },
  { title: "Kingdom Leadership", description: "The Kabaka, Katikkiro, Lukiiko and traditional institutions.", caption: "A formal session in the Buganda Lukiiko.", image: realPhotos.lukiikoSession, href: "/kingdom/leadership" },
  { title: "Culture & Tourism", description: "Cultural practices, sacred sites, language and the arts.", caption: "A traditional cultural performance.", image: realPhotos.culturalPerformance, href: "/kingdom/culture-tourism" },
  { title: "Masaza & Gombolola", description: "The traditional counties and their regional identities.", caption: "Teams and supporters at a Buganda Bika tournament.", image: realPhotos.bikaTournament, href: "/kingdom/masaza" },
  { title: "Education & Institutions", description: "Kingdom schools, universities, media and other institutions.", caption: "Graduates celebrating at an education ceremony.", image: realPhotos.educationCelebration, href: "/kingdom/institutions" },
  { title: "Community Development", description: "Community programmes, education and social initiatives.", caption: "A panel at the Nnaabagereka Ekisaakaate programme.", image: realPhotos.ekisaakaatePanel, href: "/kingdom/achievements" },
];

const sectors = [
  { title: "Agriculture & agribusiness", detail: "Production, coffee, processing and agricultural value chains.", href: "/economy/sectors#agriculture", icon: Sprout },
  { title: "Trade & commercial centres", detail: "Markets, retail, distribution and enterprise networks.", href: "/commercial-centres", icon: Store },
  { title: "Industry & manufacturing", detail: "Value addition, productive capacity and innovation.", href: "/economy/sectors", icon: Factory },
  { title: "SACCOs & cooperatives", detail: "Savings, producer groups and collective enterprise.", href: "/cooperatives", icon: Handshake },
  { title: "Tourism & hospitality", detail: "Heritage destinations, accommodation and visitor services.", href: "/kingdom/culture-tourism#heritage-destinations", icon: Landmark },
  { title: "Education & enterprise skills", detail: "Learning, skills development and opportunities for entrepreneurs.", href: "/kingdom/institutions#education-institutions", icon: GraduationCap },
];

export default function Kingdom() {
  return (
    <Shell>
      <main className={styles.page}>
        <KingdomHeritageHero />

        <nav className={styles.quickNav} aria-label="Explore Buganda">
          <div className={styles.shell}>
            <div className={styles.quickGrid}>
              <Link href="/kingdom/masaza"><MapPin size={24} aria-hidden="true"/><span><strong>18 Masaza</strong><small>Traditional counties</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
              <Link href="/kingdom/leadership"><Landmark size={24} aria-hidden="true"/><span><strong>Royal institutions</strong><small>Leadership & governance</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
              <Link href="/economy"><Building2 size={24} aria-hidden="true"/><span><strong>Enterprise</strong><small>Commerce & development</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
            </div>
          </div>
        </nav>

        <section className={styles.intro} aria-labelledby="intro-title">
          <div className={styles.shell}>
            <div className={styles.introGrid}>
              <div>
                <p className={styles.sectionKicker}>About the Kingdom</p>
                <h2 id="intro-title">Buganda: heritage and identity</h2>
              </div>
              <div className={styles.introText}>
                <p>Buganda's traditional leadership, institutions, language and Masaza form an enduring cultural identity. From the royal and administrative centres in Mengo to communities across the Kingdom, these institutions provide a shared sense of belonging.</p>
                <p>Understanding this heritage also provides context for the Chamber's work with enterprises, institutions and communities across Buganda.</p>
                <Link href="/kingdom/history" className={styles.inlineAction}>Explore Buganda's history <ArrowRight size={17} aria-hidden="true"/></Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.discover} aria-labelledby="discover-title">
          <div className={styles.shell}>
            <div className={styles.discoverHeading}>
              <div><p className={styles.sectionKicker}>Discover the Kingdom</p><h2 id="discover-title">Heritage, leadership and institutions</h2></div>
              <p>Explore the places, people and institutions that shape Buganda.</p>
            </div>
            <div className={styles.storyGrid}>
              {stories.map((story, index) => (
                <Link href={story.href} className={`${styles.storyCard} ${index === 0 ? styles.featureCard : ""}`} key={story.href}>
                  <figure className={styles.photoFrame}>
                    <ResponsivePhoto photo={story.image} width={index === 0 ? 1000 : 680} height={index === 0 ? 660 : 450} sizes={index === 0 ? "(max-width: 740px) 100vw, 60vw" : "(max-width: 740px) 100vw, 33vw"} />
                    <figcaption>{story.caption}</figcaption>
                  </figure>
                  <div className={styles.cardContent}>
                    <h3>{story.title}</h3>
                    <p>{story.description}</p>
                    <span className={styles.readMore}>Explore <ArrowUpRight size={16} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
            <p className={styles.officialLink}>Twekobe Palace photograph: <a href="https://commons.wikimedia.org/wiki/File:Twekobe.jpg" target="_blank" rel="noopener noreferrer">Kateregga1</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> (cropped for display).</p>
          </div>
        </section>

        <section className={styles.economy} aria-labelledby="economy-title">
          <div className={styles.shell}>
            <div className={styles.discoverHeading}>
              <div><p className={styles.sectionKicker}>Enterprise across Buganda</p><h2 id="economy-title">The economy of Buganda</h2></div>
              <p>Explore the sectors and business networks that connect production, markets and livelihoods.</p>
            </div>
            <div className={styles.sectorGrid}>
              {sectors.map(({title,detail,href,icon:Icon}) => (
                <Link className={styles.sectorLink} href={href} key={title}>
                  <Icon size={25} aria-hidden="true"/>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                  <ArrowUpRight size={17} aria-hidden="true"/>
                </Link>
              ))}
            </div>
            <Link href="/economy" className={styles.inlineAction}>Explore Buganda's economy <ArrowRight size={17} aria-hidden="true"/></Link>
          </div>
        </section>

        <section className={styles.community} aria-labelledby="community-title">
          <div className={styles.communityPhoto}>
            <ResponsivePhoto photo={realPhotos.birthdayRun} width={1080} height={770} sizes="(max-width: 800px) 100vw, 50vw" />
            <span>Kabaka Birthday Run — community participation</span>
          </div>
          <div className={styles.communityText}>
            <p className={styles.sectionKicker}>People at the centre</p>
            <h2 id="community-title">Community and shared purpose</h2>
            <p>Public events, cultural celebrations and community programmes bring people together across Buganda. Education, youth participation and women's enterprise are important areas of community development.</p>
            <Link href="/kingdom/achievements" className={styles.inlineAction}>Community & development <ArrowRight size={17} aria-hidden="true"/></Link>
          </div>
        </section>

        <section className={styles.chamber} aria-labelledby="chamber-title">
          <div className={styles.shell}>
            <div className={styles.chamberGrid}>
              <div>
                <p className={styles.sectionKicker}>Mengo Chamber of Commerce Limited</p>
                <h2 id="chamber-title">Uplifting Livelihoods</h2>
                <p>The Chamber seeks to strengthen business connections, enterprise capacity, trade and investment across Buganda. Learn how businesses, institutions and communities can engage with its work.</p>
                <Link className={styles.primaryAction} href="/strategy">Our strategic direction <ArrowRight size={17} aria-hidden="true"/></Link>
              </div>
              <div className={styles.chamberLinks}>
                <Link href="/membership"><UsersRound size={23} aria-hidden="true"/><span><strong>Membership</strong><small>Connect with the business community.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
                <Link href="/invest"><Building2 size={23} aria-hidden="true"/><span><strong>Trade & investment</strong><small>Explore business and investment potential.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
                <Link href="/centres"><MapPin size={23} aria-hidden="true"/><span><strong>Regional Chamber centres</strong><small>Discover the regional network.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>
              </div>
            </div>
          </div>
        </section>
        <div className={styles.officialLink}>
          <div className={styles.shell}>For official Kingdom announcements and institutional information, visit <a href="https://buganda.or.ug/" target="_blank" rel="noopener noreferrer">the Buganda Kingdom website <ArrowUpRight size={14} aria-hidden="true" /></a>.</div>
        </div>
      </main>
    </Shell>
  );
}
