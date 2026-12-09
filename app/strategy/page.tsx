import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Handshake, Scale, TrendingUp, Database, Building2, MapPinned, Eye, Compass, Wallet } from "lucide-react";
import { Shell } from "../components";
import { Breadcrumb } from "../Breadcrumb";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { realPhotos } from "../realPhotos";
import styles from "./strategy.module.css";

export const metadata: Metadata = {
  title: "Our Strategy | Mengo Chamber of Commerce Limited",
  description: "The Chamber’s vision, mission, six strategic goals and five strategic propositions under Twezimbe.",
};

const goals = [
  { title: "Revenue Generation", detail: "Strengthen sustainable institutional revenue and financial resilience.", href: "/strategic-goals", icon: Wallet },
  { title: "Membership Growth and Expansion", detail: "Expand participation across sectors and regions through structured onboarding and engagement.", href: "/membership", icon: Handshake },
  { title: "Institutional Capacity Development", detail: "Strengthen governance, Secretariat capability, digital infrastructure and service delivery.", href: "/about/leadership", icon: Building2 },
  { title: "Trade Promotion and Investment Linkages", detail: "Facilitate B2B engagements, trade missions, market access and investment connections.", href: "/exchange", icon: TrendingUp },
  { title: "Policy Advocacy and Research", detail: "Support evidence-based representation, policy briefs and public–private dialogue.", href: "/policy-advocacy", icon: Scale },
  { title: "Market Intelligence and Data Systems", detail: "Develop surveys, quarterly intelligence reports and annual sector reporting.", href: "/intelligence", icon: Database },
];

const programmes = [
  { name: "Connect", href: "/connect", detail: "Business matching, networks and strategic partnerships", icon: Handshake },
  { name: "Develop", href: "/business-advisory", detail: "Enterprise advisory, skills and capacity building", icon: Building2 },
  { name: "Advocate", href: "/policy-advocacy", detail: "Representation, policy dialogue and research", icon: Scale },
  { name: "Promote", href: "/invest", detail: "Trade, investment and market opportunities", icon: TrendingUp },
  { name: "Transform", href: "/economic-map", detail: "Regional growth, innovation and enterprise development", icon: Compass },
];
const regions = ["Greater Kampala", "Greater Mpigi", "Greater Masaka", "Greater Mityana", "Greater Luweero", "Greater Mukono"];

export default function StrategicFramework() {
  return <Shell>
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className="bp-shell">
          <Breadcrumb className={styles.breadcrumb} items={[{ label: "Chamber", href: "/about" }, { label: "Our Strategy" }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Our strategy</p>
              <h1>Our strategic direction</h1>
              <div className={styles.rule} aria-hidden="true" />
              <p className={styles.theme}>“Twezimbe”</p>
              <p className={styles.tagline}>Uplifting Livelihoods</p>
              <p className={styles.lead}>Building a competitive, connected and sustainable business ecosystem in Buganda.</p>
              <a className={styles.primaryLink} href="#strategic-goals">Explore the strategic goals <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <figure className={styles.heroPhoto}>
              <ResponsivePhoto photo={realPhotos.ceoRetreatSession} width={1200} height={800} loading="eager" fetchPriority="high" sizes="(max-width:760px) 100vw, 50vw" />
              <figcaption>A speaker addressing participants at the Buganda CEOs Retreat.</figcaption>
            </figure>
          </div>
        </div>
      </header>
      <section className={styles.foundation} aria-label="Vision and mission">
        <div className="bp-shell">
          <div className={styles.sectionIntro}><p className={styles.eyebrow}>Our institutional foundation</p><h2>Purpose and direction</h2></div>
          <div className={styles.statements}>
            <article className={styles.statement}>
              <div className={styles.statementHeading}><Eye size={32} strokeWidth={1.5} aria-hidden="true" /><h3>OUR VISION</h3></div>
              <p>A vibrant, competitive chamber of commerce that creates business opportunities, jobs and improves livelihoods for the communities.</p>
            </article>
            <article className={styles.statement}>
              <div className={styles.statementHeading}><Compass size={32} strokeWidth={1.5} aria-hidden="true" /><h3>OUR MISSION</h3></div>
              <p>To facilitate trade, investment, enterprise growth, agricultural transformation, and industrial development by providing quality business services, strategic linkages, and effective advocacy for a competitive business environment in Uganda.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="strategic-goals" className={styles.goalsSection} aria-labelledby="strategy-goals-title">
        <div className="bp-shell">
          <div className={styles.sectionIntro}><p className={styles.eyebrow}>Our focus</p><h2 id="strategy-goals-title">Six strategic goals</h2><p>Through Twezimbe, the Chamber sets out priorities for enterprise development, institutional growth and investment.</p></div>
          <div className={styles.goals}>
            {goals.map(({ title, detail, href, icon: Icon }, index) => <article className={styles.goal} key={title}>
              <div className={styles.goalMeta}><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><span>{String(index + 1).padStart(2, "0")}</span></div>
              <h3>{title}</h3><p>{detail}</p>
              <Link href={href} className={styles.textLink} aria-label={`Explore ${title}`}>Explore focus area <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </article>)}
          </div>
        </div>
      </section>
      <section className={styles.propositionsSection} aria-labelledby="strategy-propositions-title">
        <div className="bp-shell">
          <div className={styles.sectionIntro}><p className={styles.eyebrow}>Our approach</p><h2 id="strategy-propositions-title">Five strategic propositions</h2></div>
          <div className={styles.propositions}>
            {programmes.map(({name, href, detail, icon: Icon}) => <Link className={styles.proposition} href={href} key={name}>
              <div className={styles.propMeta}><Icon size={24} strokeWidth={1.6} aria-hidden="true" /><ArrowUpRight size={17} aria-hidden="true" /></div>
              <h3>{name}</h3><p>{detail}</p>
            </Link>)}
          </div>
        </div>
      </section>
      <section className={styles.regionsSection} aria-labelledby="strategy-regions-title">
        <div className={`bp-shell ${styles.regions}`}>
          <div className={styles.regionCopy}><MapPinned size={30} strokeWidth={1.5} aria-hidden="true" /><p className={styles.eyebrow}>Regional representation</p><h2 id="strategy-regions-title">Six regional economic clusters</h2><Link href="/economic-map" className={styles.primaryLink}>Explore the economic map <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <ul className={styles.regionList}>{regions.map(name => <li key={name}><MapPinned size={17} strokeWidth={1.6} aria-hidden="true" />{name}</li>)}</ul>
        </div>
        <div className="bp-shell"><p className={styles.source}>Source: MCCL 3 Year Strategic Plan 2026–2029. The goals and propositions describe the Chamber’s strategic priorities.</p></div>
      </section>
    </main>
  </Shell>;
}
