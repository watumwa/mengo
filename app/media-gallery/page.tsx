import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "../components";
import { Breadcrumb } from "../Breadcrumb";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { realPhotos, type ChamberPhoto } from "../realPhotos";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Photo Gallery | Mengo Chamber of Commerce Limited",
  description: "Explore documentary photographs of enterprise, institutions, culture and community life across Buganda.",
};

const collections: { id: string; title: string; href: string; photos: ChamberPhoto[] }[] = [
  { id: "enterprise", title: "Trade & enterprise", href: "/economy", photos: [
    realPhotos.coffeeProducts, realPhotos.enterpriseGroup, realPhotos.marketStalls,
    realPhotos.coffeeContainer, realPhotos.pewosaAgriculture, realPhotos.pewosaEnterprise,
    realPhotos.businessForum, realPhotos.institutionVisit, realPhotos.k2Launch,
  ] },
  { id: "institutions", title: "Chamber & Kingdom institutions", href: "/about", photos: [
    realPhotos.chamberInauguration, realPhotos.ceoRetreatGroup, realPhotos.ceoRetreatSession,
    realPhotos.lukiikoAssembly, realPhotos.lukiikoSession, realPhotos.budgetAssembly,
    realPhotos.budgetAddress, realPhotos.educationCelebration, realPhotos.essuubiCommunity,
  ] },
  { id: "heritage", title: "Heritage & cultural life", href: "/kingdom/culture-tourism", photos: [
    realPhotos.royalCeremony, realPhotos.culturalPerformance, realPhotos.ekisaakaatePanel,
    realPhotos.ekisaakaate, realPhotos.muslimDinner, realPhotos.enkuuka,
    realPhotos.bikaTournament, realPhotos.masazaCup,
  ] },
  { id: "community", title: "Community & livelihoods", href: "/kingdom/achievements", photos: [
    realPhotos.birthdayRun, realPhotos.birthdayRunGroup, realPhotos.birthdayRunLaunch,
    realPhotos.womenCelebration, realPhotos.youthInitiative, realPhotos.oluwaloCeremony,
  ] },
];

export default function MediaGallery() {
  return <Shell><main className={styles.page}>
    <header className={styles.header}><div className="bp-shell">
      <Breadcrumb items={[{label:"Insights",href:"/insights"},{label:"Photo gallery"}]} />
      <h1>Buganda in photographs</h1>
      <p>Enterprise, institutions, heritage and community life, documented through real photographs in the Chamber’s collection.</p>
    </div></header>
    <nav className={styles.nav} aria-label="Photo collections"><div className="bp-shell">
      {collections.map(group => <a key={group.id} href={"#" + group.id}>{group.title}</a>)}
    </div></nav>
    <div className="bp-shell">
      {collections.map(group => <section className={styles.collection} id={group.id} key={group.id} aria-labelledby={group.id + "-title"}>
        <div className={styles.heading}><h2 id={group.id + "-title"}>{group.title}</h2>
          <Link href={group.href}>Explore topic <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.grid}>{group.photos.map(photo => <figure key={photo.src}>
          <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={"View original photograph: " + photo.alt}>
            <ResponsivePhoto photo={photo} width={900} height={600} sizes="(max-width:680px) 100vw, (max-width:1000px) 50vw, 33vw" />
            <span className={styles.open}><ArrowUpRight size={18} aria-hidden="true"/></span>
          </a>
          <figcaption>{photo.alt}</figcaption>
        </figure>)}</div>
      </section>)}
      <p className={styles.note}>These photographs depict the named events and organisations. Inclusion in this collection does not imply Chamber membership or sponsorship.</p>
    </div>
  </main></Shell>;
}
