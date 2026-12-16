import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "../components";
import { PhotoPageHero } from "../PhotoPageHero";
import { DiscoveryVisual } from "../DiscoveryVisual";
import { realPhotos } from "../realPhotos";
import { discoveryPhotos, royalMarkets, rexbaMarkets, biculPortfolio, biculProfile } from "../commerceDiscovery";

export const metadata={title:"Kabaka’s Markets & Commercial Centres | Mengo Chamber of Commerce",description:"Explore royal markets, commercial centres and trading activity in Buganda."};
const marketPictures=[
 {name:"Nankulabye",photo:discoveryPhotos.nankulabye,description:"A historical view of the royal market, photographed in 2014.",portrait:true},
 {name:"Kasubi Market",photo:discoveryPhotos.kasubi,description:"Fresh produce and neighbourhood retail trade in Kampala.",portrait:false},
 {name:"Masaka Central Market",photo:discoveryPhotos.masaka,description:"One of the urban trading destinations in Masaka.",portrait:false},
];
export default function CommercialCentres(){
 return <Shell><main className="mcd">
  <PhotoPageHero photo={realPhotos.heroOwinoMarket} eyebrow="Commercial centres &amp; markets" title="Where Buganda does business" description="From the Kabaka’s markets to major town trading centres, explore the commercial places connecting entrepreneurs, suppliers and customers."/>
  <section className="mcd-section mcd-tint"><div className="bp-shell">
    <div className="mcd-heading"><div><p className="mcd-kicker">Obutale bwa Kabaka</p><h2>The Kabaka’s markets</h2><p>REXBA’s published royal-market information identifies the following markets. Select a market to look up its location; confirm current trading arrangements directly with REXBA.</p></div><a href={rexbaMarkets} className="mcd-link" target="_blank" rel="noopener noreferrer">Official royal markets <ArrowUpRight size={16} style={{display:"inline"}}/></a></div>
    <div className="mcd-grid two"><article className="mcd-card"><DiscoveryVisual photo={realPhotos.marketStalls} caption="Trading activity from the REXBA photographic collection; exact market not identified."/><div className="mcd-card-copy"><h3>Market life</h3><p>Market spaces connect retailers, food producers, small enterprises and customers.</p></div></article>
       <article className="mcd-card mcd-card-copy"><h3>Find a royal market</h3><ul className="mcd-market-list">{royalMarkets.map(market=><li key={market}><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(market+" market Kampala Uganda")}`} target="_blank" rel="noopener noreferrer">{market}<ArrowUpRight size={14}/></a></li>)}</ul><p className="mcd-source">Map searches are navigational links, not surveyed market boundaries. Source: <a href={rexbaMarkets} target="_blank" rel="noopener noreferrer">REXBA</a>.</p></article></div>
  </div></section>
  <section className="mcd-section"><div className="bp-shell"><div className="mcd-heading"><div><p className="mcd-kicker">Trading destinations</p><h2>Markets in pictures</h2><p>A visual look at a named royal market and other documented commercial centres. This gallery does not imply that all markets are owned or operated by the Kingdom.</p></div></div>
   <div className="mcd-grid">{marketPictures.map(item=><article className="mcd-card" key={item.name}><DiscoveryVisual photo={item.photo} portrait={item.portrait}/><div className="mcd-card-copy"><h3>{item.name}</h3><p>{item.description}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name+" Uganda market")}`} target="_blank" rel="noopener noreferrer">Find on map <ArrowUpRight size={15} style={{display:"inline"}}/></a></div></article>)}</div>
  </div></section>
  <section className="mcd-section mcd-tint"><div className="bp-shell"><div className="mcd-heading"><div><p className="mcd-kicker">Commercial development</p><h2>New commercial opportunities</h2><p>The Kingdom’s BICUL investment portfolio identifies county-centre redevelopment and other proposed commercial sites.</p></div></div><div className="mcd-grid two"><article className="mcd-card mcd-card-copy"><h3>County centre redevelopment</h3><p>Proposed improvements to commercial facilities, retail spaces and markets in county centres.</p><Link href="/centres#counties">Discover all 18 counties</Link><a href={biculPortfolio} target="_blank" rel="noopener noreferrer">Official opportunity listing</a></article><article className="mcd-card mcd-card-copy"><h3>Mukungwe, Busimbi &amp; Njeru</h3><p>Locations identified in BICUL’s third investment profile for possible commercial-property development.</p><a href={biculProfile} target="_blank" rel="noopener noreferrer">Review published project profile</a></article></div><p className="mcd-note">These are proposed opportunities. Confirm the present project stage and requirements with BICUL.</p></div></section>
  <section className="mcd-section"><div className="bp-shell"><h2>Connect with traders and businesses</h2><div className="mcd-actions"><Link className="mcd-action" href="/businesses/discover">Discover businesses by county</Link><Link className="mcd-action secondary" href="/invest">Investment opportunities</Link></div></div></section>
 </main></Shell>;
}