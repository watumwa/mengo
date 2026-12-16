import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell } from "../components";
import { PhotoPageHero } from "../PhotoPageHero";
import { RegionalClusterExplorer } from "../RegionalClusterExplorer";
import { realPhotos } from "../realPhotos";

export default function RegionalCentres() {
  return (
    <Shell>
      <main>
        <PhotoPageHero
          photo={realPhotos.heroMasakaStreet}
          eyebrow="Regional Chamber Network"
          title="Explore the Amabendobendo"
          description="Interact with the six Regional Chamber Clusters and the Ssaza that make up the Chamber's regional representation framework."
        />
        <RegionalClusterExplorer/>
        <section className="bp-editorial-cta"><div className="bp-shell"><div>
          <p className="bp-eyebrow">CHAMBER MEMBERSHIP</p>
          <h2>Connect with your regional business community.</h2>
          <p>Explore Chamber membership and find ways to participate in regional enterprise networks.</p>
        </div><Link href="/membership">Explore membership <ArrowRight size={18} aria-hidden="true"/></Link></div></section>
      </main>
    </Shell>
  );
}
