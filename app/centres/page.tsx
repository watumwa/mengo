import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell } from "../components";
import { PhotoPageHero } from "../PhotoPageHero";
import { RegionalClusterExplorer } from "../RegionalClusterExplorer";
import { realPhotos } from "../realPhotos";
import { chamberRegions } from "../chamberRegions";
import { countySlug } from "../commerceDiscovery";

export const metadata = {title:"Business by County | Mengo Chamber of Commerce",description:"Discover the 18 Masaza, regional business networks and investment opportunities across Buganda."};

export default function RegionalCentres() {
  return <Shell><main className="mcd">
    <PhotoPageHero photo={realPhotos.heroMasakaStreet} eyebrow="Buganda’s business geography"
      title="Discover business across the 18 counties" description="Explore the Masaza one county at a time. Find local enterprise connections, commercial opportunities and the Chamber’s regional network."/>
    <section className="mcd-section mcd-tint" id="counties"><div className="bp-shell">
      <div className="mcd-heading"><div><p className="mcd-kicker">Choose a county</p><h2>Business by Ssaza</h2><p>Find your county within the Chamber’s six regional clusters. Each profile connects you to public enterprise information, investment leads and official sources.</p></div><Link href="/businesses/discover" className="mcd-link">Search businesses <ArrowRight size={16} style={{display:"inline",verticalAlign:"middle"}}/></Link></div>
      <div className="mcd-grid">{chamberRegions.map(region=><article key={region.id} className="mcd-cluster"><h3>{region.name}</h3>{region.counties.map(name=><Link key={name} href={`/centres/${countySlug(name)}`}>{name}<ArrowRight size={16} aria-hidden="true"/></Link>)}</article>)}</div>
      <p className="mcd-note">Masaza are Buganda’s traditional counties. They are distinct from Uganda’s administrative districts; locations in a county are not automatically assigned from district names.</p>
    </div></section>
    <RegionalClusterExplorer/>
    <section className="bp-editorial-cta"><div className="bp-shell"><div><p className="bp-eyebrow">CHAMBER MEMBERSHIP</p><h2>Connect with your regional business community.</h2><p>Explore membership and participate in local enterprise networks.</p></div><Link href="/membership">Explore membership <ArrowRight size={18} aria-hidden="true"/></Link></div></section>
  </main></Shell>;
}