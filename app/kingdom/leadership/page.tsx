import { Breadcrumb } from "../../Breadcrumb";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Shell } from "../../components";
import { ResponsivePhoto } from "../../ResponsivePhoto";
import { realPhotos } from "../../realPhotos";
import styles from "./leadership.module.css";

export const metadata: Metadata = {
  title: "Kingdom Leadership | Mengo Chamber of Commerce",
  description: "The Kabaka, Nnaabagereka, Katikkiro, Cabinet, Great Lukiiko and traditional leadership of Buganda.",
};

const governance = [
  { title: "The Cabinet (Kabineeti)", text: "Ministers oversee the Kingdom’s administrative portfolios under the Katikkiro, including education, health, finance, agriculture, heritage and information.", href: "https://buganda.or.ug/cabinet/", label: "Meet the Cabinet" },
  { title: "Amasaza & Magombolola", text: "The 18 traditional counties and their local structures connect Kingdom administration with communities. They are distinct from Uganda’s statutory district administration.", href: "/kingdom/masaza", label: "Explore the Masaza" },
  { title: "Abataka — Clan heads", text: "Clan heads safeguard Kiganda customs and cultural heritage, and represent their communities within the Kingdom’s traditional institutions.", href: "https://buganda.or.ug/clans/", label: "Explore the clans" },
];

export default function KingdomLeadership() {
  return <Shell>
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.shell}>
          <Breadcrumb className={styles.breadcrumb} items={[{ label: "Kingdom", href: "/kingdom" }, { label: "Leadership" }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>Obwakabaka bwa Buganda</p>
              <h1>Leadership of<br className={styles.desktopBreak}/> the Kingdom</h1>
              <div className={styles.rule}/>
              <p className={styles.royalTitle}>Ssaabasajja Kabaka</p>
              <h2>Ronald Muwenda Mutebi II</h2>
              <p className={styles.lead}>His Majesty is the 36th Kabaka of Buganda, enthroned on 31 July 1993. The monarchy embodies the Kingdom’s heritage, cultural identity and unity.</p>
              <a className={styles.heroLink} href="https://buganda.or.ug/kabaka/" target="_blank" rel="noopener noreferrer">Office of the Kabaka <ArrowUpRight size={18} aria-hidden="true"/></a>
            </div>
            <figure className={styles.royalPortrait}><ResponsivePhoto photo={realPhotos.kabakaPortrait} width={800} height={1000} sizes="(max-width:760px) 100vw, 42vw" loading="eager" fetchPriority="high"/><figcaption>His Majesty the Kabaka in ceremonial attire</figcaption></figure>
          </div>
        </div>
      </header>
      <section className={styles.profiles} aria-labelledby="royal-heading">
        <div className={styles.shell}>
          <div className={styles.heading}><div><p className={styles.kicker}>Royal household &amp; administration</p><h2 id="royal-heading">Leadership in service of Buganda</h2></div><p>The royal household and the institutions responsible for the Kingdom’s administration have distinct cultural and public roles.</p></div>
          <div className={styles.profileGrid}>
            <article className={styles.profile}>
              <figure className={styles.profilePhoto}><ResponsivePhoto photo={realPhotos.katikkiroPortrait} width={650} height={720} sizes="(max-width:760px) 100vw, 40vw"/><figcaption>The Katikkiro in official attire</figcaption></figure>
              <div className={styles.profileCopy}><p className={styles.kicker}>Kamalabyonna · Prime Minister</p><h3>Owek. Charles Peter Mayiga</h3><p>The Katikkiro, in office since 2013, heads the Cabinet and coordinates the Kingdom’s administration on behalf of the Kabaka.</p><a className={styles.textLink} href="https://buganda.or.ug/minister/owek-charles-peter-mayiga/" target="_blank" rel="noopener noreferrer">Official profile <ArrowUpRight size={16} aria-hidden="true"/></a></div>
            </article>
            <article className={styles.profile}>
              <figure className={styles.eventPhoto}><ResponsivePhoto photo={realPhotos.ekisaakaatePanel} width={650} height={720} sizes="(max-width:760px) 100vw, 40vw"/><figcaption>A panel at the Nnaabagereka Ekisaakaate programme</figcaption></figure>
              <div className={styles.profileCopy}><p className={styles.kicker}>Her Royal Highness · Queen consort</p><h3>Nnaabagereka Sylvia Nagginda</h3><p>The Nnaabagereka supports cultural education and community development, including initiatives that promote Kiganda values and opportunities for children and families.</p><a className={styles.textLink} href="https://buganda.or.ug/nnaabagereka/" target="_blank" rel="noopener noreferrer">Official profile &amp; portrait <ArrowUpRight size={16} aria-hidden="true"/></a></div>
            </article>
          </div>
        </div>
      </section>
      <section className={styles.lukiiko} aria-labelledby="lukiiko-heading"><div className={styles.shell}><div className={styles.split}>
        <figure><ResponsivePhoto photo={realPhotos.lukiikoAssembly} width={900} height={650} sizes="(max-width:760px) 100vw, 50vw"/><figcaption>Members assembled in the Buganda Lukiiko at Bulange.</figcaption></figure>
        <div><p className={styles.kicker}>Olukiiko Olukulu</p><h2 id="lukiiko-heading">The Great Lukiiko</h2><p>Buganda’s traditional parliament brings together representatives of the counties, clans and other constituencies. It advises on policy, reviews the work of Kingdom institutions and supports cultural stewardship and community development.</p><a className={styles.textLink} href="https://buganda.or.ug/the-great-lukiiko/" target="_blank" rel="noopener noreferrer">Explore the Great Lukiiko <ArrowUpRight size={16} aria-hidden="true"/></a><a className={styles.textLink} href="https://buganda.or.ug/omukubiriza-nomumyuka/" target="_blank" rel="noopener noreferrer">Speaker &amp; Deputy Speaker <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </div></div></section>
      <section className={styles.structure} aria-labelledby="structure-heading"><div className={styles.shell}>
        <div className={styles.heading}><div><p className={styles.kicker}>Traditional governance</p><h2 id="structure-heading">Institutions and local leadership</h2></div><p>Explore the Kingdom’s administrative and cultural bodies and their individual responsibilities.</p></div>
        <div className={styles.structureGrid}>{governance.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.text}</p>{item.href.startsWith("/") ? <Link className={styles.textLink} href={item.href}>{item.label} <ArrowRight size={16} aria-hidden="true"/></Link> : <a className={styles.textLink} href={item.href} target="_blank" rel="noopener noreferrer">{item.label} <ArrowUpRight size={16} aria-hidden="true"/></a>}</article>)}</div>
        <a className={styles.textLink} href="https://buganda.or.ug/ministries/" target="_blank" rel="noopener noreferrer">Official ministries and responsibilities <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div></section>
      <section className={styles.context} aria-labelledby="context-heading"><div className={styles.shell}>
        <div className={styles.heading}><div><p className={styles.kicker}>Royal and institutional life</p><h2 id="context-heading">The Kingdom in pictures</h2></div><p>Royal landmarks and gatherings of Kingdom institutions.</p></div>
        <div className={styles.gallery}>
          <figure><ResponsivePhoto photo={realPhotos.kabakaPalaceHero} width={700} height={450} sizes="(max-width:760px) 100vw, 33vw"/><figcaption>The Kabaka’s Palace, Mengo.</figcaption></figure>
          <figure><ResponsivePhoto photo={realPhotos.ceoRetreatGroup} width={700} height={450} sizes="(max-width:760px) 100vw, 33vw"/><figcaption>Participants at the Buganda CEOs Retreat.</figcaption></figure>
          <figure><ResponsivePhoto photo={realPhotos.ceoRetreatSession} width={700} height={450} sizes="(max-width:760px) 100vw, 33vw"/><figcaption>Strategic dialogue at the Buganda CEOs Retreat.</figcaption></figure>
          <figure><ResponsivePhoto photo={realPhotos.budgetAssembly} width={700} height={450} sizes="(max-width:760px) 100vw, (max-width:1050px) 50vw, 25vw"/><figcaption>Members assembled in the Buganda Lukiiko during a budget reading.</figcaption></figure>
        </div>
      </div></section>
      <section className={styles.related} aria-label="Related information"><div className={styles.shell}><h2>Explore the Kingdom</h2><div className={styles.relatedGrid}><Link href="/kingdom/history">History &amp; Heritage <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/kingdom/institutions">Kingdom Institutions <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/kingdom/masaza">Masaza &amp; Gombolola <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/about/leadership">Chamber Board &amp; Leadership <ArrowRight size={18} aria-hidden="true"/></Link></div><p>For official appointments and the full list of officeholders, consult <a href="https://buganda.or.ug/" target="_blank" rel="noopener noreferrer">the Kingdom’s website</a>. The Chamber’s own governance is presented separately.</p></div></section>
    </main>
  </Shell>;
}
