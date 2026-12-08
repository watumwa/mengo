import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Shell } from "../../components";
import { ResponsivePhoto } from "../../ResponsivePhoto";
import { realPhotos } from "../../realPhotos";
import styles from "./history.module.css";

export const metadata: Metadata = {
  title: "History & Heritage of Buganda | Mengo Chamber of Commerce",
  description: "Discover the origins, historical milestones, institutions and living cultural heritage of the Kingdom of Buganda.",
};

const officialHistory = "https://buganda.or.ug/history-of-buganda/";
const milestones = [
  { period: "Early Kingdom", title: "Origins of Buganda", description: "The Kingdom's traditions trace its foundation to Kabaka Kintu. Over the centuries, royal leadership, clans and territorial administration shaped Buganda's identity." },
  { period: "1900", title: "The Buganda Agreement", description: "An agreement with the British colonial administration reshaped governance and land tenure within the Uganda Protectorate." },
  { period: "1955", title: "A revised constitutional arrangement", description: "The 1955 Buganda Agreement revised the earlier arrangements between the Kingdom and the colonial administration." },
  { period: "1962–1967", title: "Independence and constitutional change", description: "Uganda became independent in 1962. The political crisis of 1966 and subsequent constitutional changes brought an end to the Kingdom's recognised status." },
  { period: "31 July 1993", title: "Restoration of the Kingdom", description: "Ronald Muwenda Mutebi II was enthroned as the 36th Kabaka, marking the restoration of Buganda's traditional monarchy." },
];

export default function KingdomHistory() {
  return (
    <Shell>
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.shell}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/kingdom">Kingdom</Link><span aria-hidden="true">/</span>
              <span aria-current="page">History &amp; Heritage</span>
            </nav>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}>Obwakabaka bwa Buganda</p>
                <h1>The history <em>of Buganda</em></h1>
                <p className={styles.lead}>Centuries of royal leadership, cultural traditions and historical change have shaped the Kingdom and its people.</p>
                <a className={styles.primary} href="#historical-timeline">Discover the history <ArrowRight size={18} aria-hidden="true" /></a>
              </div>
              <figure className={styles.heroFigure}>
                <ResponsivePhoto photo={realPhotos.palaceLocal} width={1280} height={720} loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 50vw" className={styles.heroPhoto} />
                <figcaption>Twekobe Palace, Mengo · <a href="https://commons.wikimedia.org/wiki/File:Twekobe.jpg" target="_blank" rel="noopener noreferrer">Kateregga1</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</figcaption>
              </figure>
            </div>
          </div>
        </header>

        <section className={styles.chronicle} id="historical-timeline" aria-labelledby="timeline-heading">
          <div className={styles.shell}>
            <div className={styles.chronicleGrid}>
              <div className={styles.chronicleIntro}>
                <p className={styles.kicker}>Historical chronology</p>
                <h2 id="timeline-heading">The Kingdom through time</h2>
                <p>From the formation of the Kingdom to its restoration, these selected milestones provide a concise introduction to Buganda's history.</p>
                <a className={styles.textLink} href={officialHistory} target="_blank" rel="noopener noreferrer">Official Kingdom history <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <ol className={styles.timeline}>
                {milestones.map(({period,title,description}) => (
                  <li key={period}>
                    <p className={styles.period}>{period}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.heritage} aria-labelledby="heritage-heading">
          <div className={styles.shell}>
            <div className={styles.heritageHeading}>
              <div><p className={styles.kicker}>Living heritage</p><h2 id="heritage-heading">Institutions, identity and tradition</h2></div>
              <p>Buganda's heritage is expressed through its language, clans, royal institutions and cultural practices.</p>
            </div>
            <div className={styles.stories}>
              <article>
                <figure><ResponsivePhoto photo={realPhotos.heritage} width={800} height={550} sizes="(max-width:760px) 100vw, 50vw" /><figcaption>Clan heads at Bulange, Mengo · Samson Ssemakadde, CC0.</figcaption></figure>
                <h3>Clans and cultural identity</h3>
                <p>Clan affiliations, Luganda and shared traditions remain important parts of community identity.</p>
                <Link className={styles.textLink} href="/kingdom/culture-tourism#heritage-destinations">Explore heritage destinations <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>
              <article>
                <figure><ResponsivePhoto photo={realPhotos.lukiikoSession} width={800} height={550} sizes="(max-width:760px) 100vw, 50vw" /><figcaption>A formal session of the Buganda Lukiiko.</figcaption></figure>
                <h3>Royal institutions</h3>
                <p>The Kabaka, Lukiiko and traditional administrative structures form part of the Kingdom's institutional heritage.</p>
                <Link className={styles.textLink} href="/kingdom/leadership">Kingdom leadership <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.references} aria-labelledby="references-heading">
          <div className={styles.shell}>
            <h2 id="references-heading">Historical sources &amp; further reading</h2>
            <p>Consult the Kingdom's own historical publications and the archival agreement for a fuller account.</p>
            <ul>
              <li><a href={officialHistory} target="_blank" rel="noopener noreferrer">Ebyafayo — History of Buganda <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href="https://buganda.or.ug/publication/brief-history-of-the-kingdom-of-buganda/" target="_blank" rel="noopener noreferrer">Brief History of the Kingdom of Buganda <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href="https://www.loc.gov/item/2021666785/" target="_blank" rel="noopener noreferrer">The Buganda Agreement, 1955 — Library of Congress <ArrowUpRight size={16} aria-hidden="true" /></a></li>
            </ul>
            <Link className={styles.textLink} href="/kingdom">Back to Kingdom overview <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}
