import Link from "next/link";
import { ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Building2, Globe2, Handshake, Landmark, MapPinned, Scale, UsersRound } from "lucide-react";
import { Shell } from "./components";
import { HomeLandmarkHero } from "./HomeLandmarkHero";
import { HeroStoryCarousel } from "./HeroStoryCarousel";
import { LatestChamberUpdates } from "./LatestChamberUpdates";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { realPhotos } from "./realPhotos";
import styles from "./home-premium.module.css";

const services = [
  { title: "Membership", text: "Become part of a connected business community.", href: "/membership", icon: UsersRound },
  { title: "Discover businesses", text: "Explore enterprises by traditional county and sector.", href: "/businesses/discover", icon: Building2 },
  { title: "Trade & investment", text: "Explore Kingdom-led investment opportunities and commercial partnerships.", href: "/invest", icon: Globe2 },
  { title: "Business support", text: "Access enterprise advisory and market-readiness pathways.", href: "/services", icon: BriefcaseBusiness },
];
const commitments = [
  { title: "Connect", text: "Markets, investors, finance, technology and strategic partners.", href: "/trade-investment", icon: Handshake },
  { title: "Develop", text: "Capacity, productivity, quality, innovation and value addition.", href: "/services", icon: BriefcaseBusiness },
  { title: "Advocate", text: "A conducive business environment and a stronger business voice.", href: "/policy-advocacy", icon: Scale },
  { title: "Promote", text: "Buganda as a destination for trade, investment, tourism and enterprise.", href: "/invest", icon: Landmark },
  { title: "Transform", text: "Digitalisation, inclusive enterprise growth and new commercial opportunity.", href: "/intelligence", icon: BarChart3 },
];
const credentials = [
  { title: "Kingdom of Buganda", text: "Established by the Kingdom", icon: Landmark },
  { title: "18 Masaza", text: "Regional reach across Buganda", icon: MapPinned },
  { title: "Limited by guarantee", text: "Institutional form", icon: Building2 },
];

export default function HomePage() {
  return <Shell>
    <main className={`mc-nema-home ${styles.page}`}>
      <HomeLandmarkHero>
        <div className="bp-shell mc-nema-hero-grid">
          <div className="mc-nema-hero-copy">
            <h1 id="home-title"><span className="mc-nema-brand-name">Mengo Chamber </span><span className="mc-nema-brand-description">of Commerce Limited</span></h1>
            <p className="mc-nema-twezimbe">Twezimbe</p>
            <div className="mc-nema-hero-rule" />
            <p className="mc-nema-hero-summary">Uplifting Livelihoods.</p>
            <p className={styles.heroStatement}>Advancing trade, investment and enterprise development across Buganda.</p>
            <div className="mc-nema-hero-actions">
              <Link href="/membership" className="mc-nema-primary-action">Explore membership <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/opportunities" className="mc-nema-secondary-action">Explore opportunities <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <p className="mc-nema-photo-credit">Bulange Mengo · <a href="https://commons.wikimedia.org/wiki/File:Buganda_Court_Building1.jpg" target="_blank" rel="noopener noreferrer">Dixon099</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · cropped and darkened</p>
      </HomeLandmarkHero>

      <section className={styles.credentials} aria-label="Institutional profile">
        <div className={`bp-shell ${styles.credentialsGrid}`}>
          {credentials.map(({title,text,icon:Icon}) => <article key={title}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /><div><strong>{title}</strong><span>{text}</span></div></article>)}
        </div>
      </section>

      <section className={styles.about} aria-labelledby="mc-home-about-title">
        <div className={`bp-shell ${styles.aboutGrid}`}>
          <div className={styles.aboutCopy}>
            <p className={styles.kicker}>Who we are</p>
            <h2 id="mc-home-about-title">A Chamber for enterprise and opportunity</h2>
            <p className={styles.lead}>Mengo Chamber of Commerce Limited brings together businesses, institutions, cooperatives, investors and partners to build a competitive and sustainable business ecosystem in Buganda.</p>
            <p>Established by the Kingdom of Buganda, the Chamber focuses on market access, business development, trade, investment and constructive policy dialogue.</p>
            <div className={styles.links}><Link href="/about" className={styles.solidLink}>Discover the Chamber <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/about/leadership" className={styles.textLink}>Meet our leadership <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          </div>
          <figure className={styles.aboutPhoto}>
            <ResponsivePhoto photo={realPhotos.chamberInauguration} width={1024} height={683} sizes="(max-width: 850px) 100vw, 55vw" />
            <figcaption>Inauguration of Mengo Chamber of Commerce Limited.</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.services} aria-labelledby="business-gateway-title">
        <div className={`bp-shell ${styles.servicesGrid}`}>
          <div className={styles.serviceIntro}><p className={styles.kicker}>Business services</p><h2 id="business-gateway-title">Your gateway to business growth</h2><p>Find the connections, information and support your enterprise needs.</p><Link href="/services" className={styles.textLink}>Explore our services <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <div className={styles.serviceList}>
            {services.map(({title,text,href,icon:Icon},i) => <Link href={href} key={title} className={styles.service}><span className={styles.serviceNumber}>{String(i+1).padStart(2,"0")}</span><Icon size={29} strokeWidth={1.55} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className={styles.serviceArrow} size={21} aria-hidden="true" /></Link>)}
          </div>
        </div>
      </section>

      <section className={styles.strategy} aria-labelledby="mandate-title">
        <div className={`bp-shell ${styles.strategyGrid}`}>
          <div className={styles.strategyFeature}>
            <p className={styles.kicker}>Our strategic direction</p><h2>“Twezimbe”</h2><p className={styles.strategyTagline}>Uplifting Livelihoods</p><div className={styles.goldRule} aria-hidden="true" /><p>A competitive, connected and sustainable business ecosystem in Buganda.</p><Link href="/strategy" className={styles.goldLink}>Explore our strategy <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className={styles.commitmentPanel}>
            <p className={styles.kicker}>Our work</p><h2 id="mandate-title">Five strategic commitments</h2>
            <div className={styles.commitments}>
              {commitments.map(({title,text,href,icon:Icon}) => <Link href={href} key={title}><Icon size={25} strokeWidth={1.6} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={17} aria-hidden="true" /></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.commerce} aria-labelledby="commerce-title">
        <div className="bp-shell">
          <div className={styles.sectionHeader}><div><p className={styles.kicker}>Trade and enterprise</p><h2 id="commerce-title">Discover business opportunities</h2></div><Link href="/economy" className={styles.textLink}>Explore Buganda’s economy <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <div className={styles.commerceGrid}>
            <article className={styles.commerceFeature}>
              <Link href="/invest" className={styles.commerceMain}>
                <ResponsivePhoto photo={realPhotos.ceoRetreatSession} width={1800} height={1200} sizes="(max-width:850px) 100vw, 55vw" />
                <div className={styles.commerceCaption}><div><span>Trade &amp; investment</span><h3>Connecting enterprise to markets</h3><p>Discover investment and market linkages.</p></div><ArrowUpRight size={25} aria-hidden="true" /></div>
              </Link>
              <p className={styles.imageNote}>Business and institutional leaders during the Buganda CEOs Retreat.</p>
            </article>
            <Link href="/centres" className={styles.regionalFeature}><MapPinned size={32} strokeWidth={1.5} aria-hidden="true" /><span>Regional network</span><strong>18</strong><h3>Masaza. Shared opportunity.</h3><p>Discover businesses, markets and investment opportunities county by county.</p><div className={styles.regionalLink}>Discover the 18 counties <ArrowRight size={17} aria-hidden="true" /></div></Link>
          </div>
        </div>
      </section>

      <section className={`mc-home-featured ${styles.news}`} aria-labelledby="mc-home-featured-title">
        <div className="bp-shell">
          <div className={styles.sectionHeader}><div><p className={styles.kicker}>From the business community</p><h2 id="mc-home-featured-title">News, events &amp; trade</h2></div><div className={styles.newsLinks}><Link href="/insights" className={styles.textLink}>All updates <ArrowUpRight size={15} aria-hidden="true" /></Link><Link href="/events-calendar" className={styles.textLink}>Events <ArrowUpRight size={15} aria-hidden="true" /></Link><Link href="/media-gallery" className={styles.textLink}>Photo gallery <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
          <div className="mc-home-featured-carousel"><HeroStoryCarousel /></div>
        </div>
      </section>
      <LatestChamberUpdates />
      <section className={styles.membership} aria-labelledby="mc-home-membership-title">
        <div className={styles.membershipBackdrop} aria-hidden="true">
          <ResponsivePhoto photo={{ ...realPhotos.homeMembershipPartnership, position: undefined }} width={1280} height={960} sizes="100vw" />
        </div>
        <div className={`bp-shell ${styles.membershipGrid}`}>
          <div><p className={styles.kicker}>Membership</p><h2 id="mc-home-membership-title">Be part of the Chamber.</h2></div>
          <div><p>Connect with enterprises, institutions and partners working to expand commercial opportunity and improve livelihoods across Buganda and beyond.</p><div className={styles.links}><Link href="/membership/apply" className={styles.goldLink}>Apply to join <ArrowRight size={17} aria-hidden="true" /></Link><Link href="/membership" className={styles.outlineLink}>Explore membership <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
        </div>
        <p className={styles.membershipPhotoNote}>Henan Chamber leadership ceremony, Kololo · <a href="https://bugandauk.com/en/news/buganda-news/china-henan-chamber-commerce-new-leadership-sun-zhongyi-kampala-2026" target="_blank" rel="noopener noreferrer">Photo source</a></p>
      </section>
    </main>
  </Shell>;
}

