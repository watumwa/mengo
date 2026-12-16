import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import styles from "./agriculture.module.css";
import { ResponsivePhoto } from "../../ResponsivePhoto";
import { realPhotos, type ChamberPhoto } from "../../realPhotos";
import { commonsPhoto, discoveryPhotos } from "../../commerceDiscovery";
import { PhotoCredit } from "../../PhotoCredit";

const chains: {title:string;description:string;opportunity:string;photo:ChamberPhoto}[] = [
  {
    "title": "Coffee & matooke (Emmwanyi n'Emmere)",
    "description": "Coffee connects growers to local and export markets. Intercropping with bananas supports diversified farm income and food production.",
    "opportunity": "Seedlings, collection, drying, grading, roasting and packaging.",
    "photo": commonsPhoto("Coffee and Banana Plantations in Kireka ,Kampala Uganda.jpg","0/0c","Catherine Awidi","Coffee and banana cultivation in Kireka, Uganda.","center","CC BY 4.0")
  },
  {
    "title": "Food crops & horticulture",
    "description": "Maize, beans, cassava, sweet potatoes, fruits and vegetables support food security and supply urban and regional markets.",
    "opportunity": "Quality seed, irrigation, aggregation, storage, cold chains and processing.",
    "photo": commonsPhoto("Maize garden 1.jpg","7/71","Denis kasozi","Maize cultivation in Uganda.","center","CC BY 4.0")
  },
  {
    "title": "Livestock (Obulunzi)",
    "description": "Cattle, goats and pigs support meat production and household enterprise.",
    "opportunity": "Animal feed, breeding, veterinary care, meat processing and market access.",
    "photo": commonsPhoto("Urban Livestock Farming 01.jpg","0/07","Ssemmanda will","Cattle farming in Kireka, Uganda.")
  },
  {
    "title": "Dairy (Amata)",
    "description": "Milk production supports farming households and connects livestock keepers to processors and consumers.",
    "opportunity": "Milk collection centres, chilling, feed, quality assurance and dairy processing.",
    "photo": discoveryPhotos.dairy
  },
  {
    "title": "Poultry (Enkoko)",
    "description": "Egg and broiler production support commercial farms and smaller enterprises, from hatcheries to retail markets.",
    "opportunity": "Chicks, feed, housing, animal health, egg grading and poultry processing.",
    "photo": discoveryPhotos.poultry
  },
  {
    "title": "Fisheries & aquaculture (Obuvubi)",
    "description": "Lake Victoria fisheries and fish farming link producers and fishing communities with traders, processors and consumers.",
    "opportunity": "Responsible aquaculture, fish handling, cold storage and value addition.",
    "photo": commonsPhoto("Fishermen pulling in the nets to get the catch 01.jpg","d/d4","Ssemmanda will","Fishing activity on Lake Victoria.")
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
export function AgricultureSection(){
 return <section id="agriculture" className={styles.section} aria-labelledby="agriculture-title"><div className="bp-shell">
  <div className={styles.intro}><div><p className={styles.kicker}>Obulimi, obulunzi n'obuvubi</p><h2 id="agriculture-title">Agriculture &amp; agribusiness in Buganda</h2></div><p>From farm production and food security to processing, trade and exports, agriculture connects households, cooperatives and enterprises throughout the Kingdom.</p></div>
  <div className={styles.grid}>{chains.map(chain=><article key={chain.title} className={styles.card}>
    <figure><ResponsivePhoto photo={chain.photo} width={960} height={640} sizes="(max-width:760px) 100vw, 50vw" loading="lazy"/><figcaption>{chain.photo.alt}<PhotoCredit photo={chain.photo}/></figcaption></figure>
    <div className={styles.copy}><h3>{chain.title}</h3><p>{chain.description}</p><h4>Business opportunities</h4><p>{chain.opportunity}</p></div>
  </article>)}</div>
  <section className={styles.value} aria-labelledby="farm-to-market-title">
    <div className={styles.valueBackdrop} aria-hidden="true"><ResponsivePhoto photo={realPhotos.coffeePlantationHero} width={1920} height={1080} sizes="100vw" /></div>
    <div className={styles.valueCopy}><p className={styles.kicker}>Agricultural transformation</p><h2 id="farm-to-market-title">From farm to market</h2><p>Investment can support quality planting material, farmer training, aggregation, storage, transport, processing and access to buyers. For specific investment opportunities, contact the Chamber.</p><Link href="/invest">Explore trade &amp; investment <ArrowRight size={16} aria-hidden="true"/></Link></div>
    <figure><ResponsivePhoto photo={realPhotos.coffeeContainer} width={720} height={1280} sizes="(max-width:760px) 100vw, 34vw" /><figcaption>Coffee sacks prepared for shipment at Mwanyi Terimba.</figcaption></figure>
    <div className={styles.valueCredit}>Background: {realPhotos.coffeePlantationHero.alt}<PhotoCredit photo={realPhotos.coffeePlantationHero}/></div>
  </section>
  <div className={styles.agencies}><p className={styles.kicker}>Kingdom institutions</p><h2>Organisations supporting agricultural development</h2><p>The Kingdom's Ministry of Agriculture, Co-operatives, Commerce and Fisheries lists these agencies in its public mandate. Confirm specific services directly with each institution.</p><div className={styles.agencyGrid}>{agencies.map(item=><article key={item.name}><h3>{item.name}</h3><p>{item.text}</p>{item.href && <Link href={item.href}>Institution profiles <ArrowRight size={15} aria-hidden="true"/></Link>}</article>)}</div></div>
  <div className={styles.resources}><h3>Official resources for farmers and enterprises</h3><a href={officialMinistry} target="_blank" rel="noopener noreferrer">Buganda Kingdom agriculture ministry <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://www.agriculture.go.ug/strategic-12-campaign-enterprise-manuals/" target="_blank" rel="noopener noreferrer">MAAIF agricultural enterprise guides <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://www.agriculture.go.ug/maaif-agricultural-extension-services/" target="_blank" rel="noopener noreferrer">Agricultural extension services <ArrowUpRight size={16} aria-hidden="true"/></a></div>
 </div></section>
}
