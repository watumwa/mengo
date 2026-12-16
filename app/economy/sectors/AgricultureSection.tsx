import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import styles from "./agriculture.module.css";
import { ResponsivePhoto } from "../../ResponsivePhoto";
import { realPhotos } from "../../realPhotos";

const chains = [
  {
    "title": "Coffee & matooke (Emmwanyi n'Emmere)",
    "description": "Coffee connects growers to local and export markets. Intercropping with bananas supports diversified farm income and food production.",
    "opportunity": "Seedlings, collection, drying, grading, roasting and packaging.",
    "file": "Coffee and Banana Plantations in Kireka ,Kampala Uganda.jpg",
    "author": "Catherine Awidi",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "caption": "Coffee and banana cultivation in Kireka, Uganda."
  },
  {
    "title": "Food crops & horticulture",
    "description": "Maize, beans, cassava, sweet potatoes, fruits and vegetables support food security and supply urban and regional markets.",
    "opportunity": "Quality seed, irrigation, aggregation, storage, cold chains and processing.",
    "file": "Maize garden 1.jpg",
    "author": "Denis kasozi",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "caption": "Maize cultivation in Uganda."
  },
  {
    "title": "Livestock, dairy & poultry",
    "description": "Cattle, goats, pigs and poultry provide meat, milk, eggs and enterprise opportunities for farming households.",
    "opportunity": "Animal feed, veterinary services, milk collection, cooling and hygienic processing.",
    "file": "Urban Livestock Farming 01.jpg",
    "author": "Ssemmanda will",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Cattle farming in Kireka, Uganda."
  },
  {
    "title": "Fisheries & aquaculture (Obuvubi)",
    "description": "Lake Victoria fisheries and fish farming link producers and fishing communities with traders, processors and consumers.",
    "opportunity": "Responsible aquaculture, fish handling, cold storage and value addition.",
    "file": "Fishermen pulling in the nets to get the catch 01.jpg",
    "author": "Ssemmanda will",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Fishing activity on Lake Victoria."
  }
];
const officialMinistry = "https://buganda.or.ug/ministry/ministule-yobulimi-obwegassi-obusuubuzi-nobuvubi/";
const agencies = [
  {name:"Mwanyi Terimba",text:"Coffee promotion and commercial value chains.",href:"/kingdom/institutions#enterprise-institutions"},
  {name:"BUCADEF",text:"Community development and agricultural enterprise.",href:"/kingdom/institutions#development-institutions"},
  {name:"CBS PEWOSA",text:"Community training and enterprise development.",href:"/kingdom/institutions#development-institutions"},
  {name:"BUCODA",text:"Cooperative development, as identified by the Kingdom ministry."},
  {name:"Ssuubiryo Zambogo SACCO",text:"Cooperative finance and member savings.",href:"/kingdom/institutions#enterprise-institutions"},
  {name:"Buladde SACCO",text:"Cooperative institution listed by the Kingdom ministry."}
];
const commonsName = (file:string) => encodeURIComponent(file.replaceAll(" ", "_"));
export function AgricultureSection(){
 return <section id="agriculture" className={styles.section} aria-labelledby="agriculture-title"><div className="bp-shell">
  <div className={styles.intro}><div><p className={styles.kicker}>Obulimi, obulunzi n'obuvubi</p><h2 id="agriculture-title">Agriculture &amp; agribusiness in Buganda</h2></div><p>From farm production and food security to processing, trade and exports, agriculture connects households, cooperatives and enterprises throughout the Kingdom.</p></div>
  <div className={styles.grid}>{chains.map(chain=><article key={chain.title} className={styles.card}>
    <figure><img src={"https://commons.wikimedia.org/wiki/Special:Redirect/file/"+commonsName(chain.file)+"?width=960"} alt={chain.caption} width={960} height={640} loading="lazy" decoding="async"/><figcaption>{chain.caption} <a href={"https://commons.wikimedia.org/wiki/File:"+commonsName(chain.file)} target="_blank" rel="noopener noreferrer">{chain.author}</a> · <a href={chain.licenceUrl} target="_blank" rel="noopener noreferrer">{chain.licence}</a></figcaption></figure>
    <div className={styles.copy}><h3>{chain.title}</h3><p>{chain.description}</p><h4>Business opportunities</h4><p>{chain.opportunity}</p></div>
  </article>)}</div>
  <div className={styles.value}><div><p className={styles.kicker}>Agricultural transformation</p><h2>From farm to market</h2><p>Investment can support quality planting material, farmer training, aggregation, storage, transport, processing and access to buyers. For specific investment opportunities, contact the Chamber.</p><Link href="/invest">Explore trade &amp; investment <ArrowRight size={16} aria-hidden="true"/></Link></div><figure><ResponsivePhoto photo={realPhotos.coffeeContainer} width={720} height={1280} sizes="(max-width:760px) 100vw, 34vw" /><figcaption>Coffee sacks prepared for shipment at Mwanyi Terimba.</figcaption></figure></div>
  <div className={styles.agencies}><p className={styles.kicker}>Kingdom institutions</p><h2>Organisations supporting agricultural development</h2><p>The Kingdom's Ministry of Agriculture, Co-operatives, Commerce and Fisheries lists these agencies in its public mandate. Confirm specific services directly with each institution.</p><div className={styles.agencyGrid}>{agencies.map(item=><article key={item.name}><h3>{item.name}</h3><p>{item.text}</p>{item.href && <Link href={item.href}>Institution profiles <ArrowRight size={15} aria-hidden="true"/></Link>}</article>)}</div></div>
  <div className={styles.resources}><h3>Official resources for farmers and enterprises</h3><a href={officialMinistry} target="_blank" rel="noopener noreferrer">Buganda Kingdom agriculture ministry <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://www.agriculture.go.ug/strategic-12-campaign-enterprise-manuals/" target="_blank" rel="noopener noreferrer">MAAIF agricultural enterprise guides <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://www.agriculture.go.ug/maaif-agricultural-extension-services/" target="_blank" rel="noopener noreferrer">Agricultural extension services <ArrowUpRight size={16} aria-hidden="true"/></a></div>
 </div></section>
}
