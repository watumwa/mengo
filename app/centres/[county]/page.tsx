import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Shell } from "../../components";
import { DiscoveryVisual } from "../../DiscoveryVisual";
import { busimbiHealthCentreArticle, realPhotos } from "../../realPhotos";
import { counties, publicBusinesses, biculPortfolio, biculProfile, countyPhotos } from "../../commerceDiscovery";

type Props={params:Promise<{county:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return counties.map(item=>({county:item.slug}));}
export async function generateMetadata({params}:Props){
  const {county}=await params;
  const item=counties.find(c=>c.slug===county);
  return item ? {title:`${item.name} County | Mengo Chamber of Commerce`,description:`Explore business connections and published investment opportunities in ${item.name}, Buganda.`} : {};
}
export default async function CountyPage({params}:Props){
  const {county}=await params;
  const item=counties.find(c=>c.slug===county);
  if(!item) notFound();
  const businesses=publicBusinesses.filter(b=>b.county===item.name);
  const photo=countyPhotos[item.name];
  return <Shell><main className="mcd">
    <header className="mcd-hero-simple"><div className={photo?"bp-shell mcd-county-hero-grid":"bp-shell"}><div><Link href="/centres#counties" className="mcd-back">← All 18 counties</Link><p className="mcd-kicker" style={{marginTop:24}}>{item.region.name} regional cluster</p><h1>{item.name} County</h1><p>Discover enterprises, commercial connections and published investment opportunities in {item.name} Ssaza.</p>
      <div className="mcd-actions"><Link className="mcd-action secondary" href={`/businesses/discover?county=${encodeURIComponent(item.name)}`}>Discover businesses <ArrowRight size={17}/></Link><Link className="mcd-action secondary" href="/invest">Investment portfolio <ArrowRight size={17}/></Link></div>
    </div>{photo&&<DiscoveryVisual photo={photo}/>}</div></header>
    <section className="mcd-section"><div className="bp-shell"><div className="mcd-heading"><div><p className="mcd-kicker">Local enterprise</p><h2>Business connections in {item.name}</h2><p>Public enterprise leads are separate from Chamber-approved membership listings.</p></div></div>
      {businesses.length ? <div className="mcd-grid">{businesses.map(b=><article key={b.name} className="mcd-card mcd-card-copy"><p className="mcd-kicker">{b.sector}</p><h3>{b.name}</h3><p><strong>{b.location}</strong></p><p>{b.description}</p><a href={b.source} target="_blank" rel="noopener noreferrer">Public source <ArrowUpRight size={15} style={{display:"inline"}}/></a></article>)}</div> :
      <div className="mcd-note"><strong>Local business records are being collected.</strong> The Chamber has not yet published a sourced list of individual enterprises for {item.name} here. Businesses can submit details through <Link href="/membership/apply">membership registration</Link>, or contact the Chamber to be considered for the directory.</div>}
      <div className="mcd-actions"><Link href="/businesses" className="mcd-action">Chamber-approved directory</Link><Link href="/commercial-centres" className="mcd-action secondary">Markets &amp; commercial centres</Link></div>
    </div></section>
    {item.name === "Ssingo" && <section className="mcd-section" id="healthcare-development" aria-labelledby="healthcare-development-title">
      <div className="bp-shell">
        <div className="mcd-heading"><div><p className="mcd-kicker">Kingdom-led community development</p><h2 id="healthcare-development-title">Healthcare development in Ssingo</h2><p>Discover a documented initiative strengthening healthcare infrastructure in the county.</p></div></div>
        <article className="mcd-card mcd-county-health-feature">
          <DiscoveryVisual photo={realPhotos.healthcareCountyVisit}/>
          <div className="mcd-card-copy">
            <h3>Kabaka Muteesa II Health Centre IV</h3>
            <p><strong>Busiimbi, Mityana · Ssingo County</strong></p>
            <p>The Buganda Kingdom handed over the health centre to Mengo Hospital for management in 2025. The project reflects the Kingdom’s commitment to improving access to healthcare and community wellbeing.</p>
            <p>For current services and operational information, consult Mengo Hospital directly.</p>
            <a href={busimbiHealthCentreArticle} target="_blank" rel="noopener noreferrer">Read the official handover story <ArrowUpRight size={15} aria-hidden="true" style={{display:"inline"}}/></a>
          </div>
        </article>
      </div>
    </section>}
    <section className="mcd-section mcd-tint"><div className="bp-shell"><div className="mcd-heading"><div><p className="mcd-kicker">Kingdom-led development</p><h2>Published investment leads</h2><p>Explore opportunities identified by the Kingdom’s investment arm, BICUL. These are proposals or opportunities, not a claim that development is complete.</p></div></div>
    <div className="mcd-grid two"><article className="mcd-card mcd-card-copy"><h3>Sports &amp; recreation infrastructure</h3><p>BICUL’s third investment profile identifies {item.sportsSites.join(" and ")} in {item.name} for proposed sports infrastructure.</p><a href={biculProfile} target="_blank" rel="noopener noreferrer">Read the investment profile <ArrowUpRight size={15} style={{display:"inline"}}/></a></article>
      <article className="mcd-card mcd-card-copy"><h3>County cooperative finance</h3><p>BICUL’s investment profile also describes a county-based SACCO financing initiative. Contact the promoter to confirm the current programme and participating cooperatives.</p><a href={biculProfile} target="_blank" rel="noopener noreferrer">Read the official project profile</a></article>
      {item.projects.length>0 && <article className="mcd-card mcd-card-copy"><h3>Other published opportunities</h3><ul className="mcd-list">{item.projects.map(p=><li key={p}>{p}</li>)}</ul><a href={biculPortfolio} target="_blank" rel="noopener noreferrer">BICUL portfolio <ArrowUpRight size={15} style={{display:"inline"}}/></a></article>}
    </div><p className="mcd-note">Confirm current availability, site boundaries, land rights and requirements with BICUL. No financial offer or development status is implied.</p></div></section>
    <section className="mcd-section"><div className="bp-shell"><div className="mcd-heading"><div><p className="mcd-kicker">Regional network</p><h2>More counties in {item.region.name}</h2></div></div><div className="mcd-actions">{item.region.counties.filter(name=>name!==item.name).map(name=><Link className="mcd-action secondary" key={name} href={`/centres/${name.toLowerCase()}`}>{name} <ArrowRight size={16}/></Link>)}<Link className="mcd-action" href="/contact">Contact the Chamber</Link></div></div></section>
  </main></Shell>;
}