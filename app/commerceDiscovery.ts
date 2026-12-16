import { chamberRegions } from "./chamberRegions";
import type { ChamberPhoto } from "./realPhotos";

export const biculPortfolio = "https://bicul.co.ug/investment-opportunities/";
export const biculProfile = "https://bicul.co.ug/wp-content/uploads/2025/09/BUGANDAINVESTMENTPROFILEED32025.pdf";
export const rexbaMarkets = "https://rexba.co.ug/obutale-bwakabaka/";
export const countySlug = (name: string) => name.toLowerCase();
export const countyNames = chamberRegions.flatMap(region => region.counties);

// BICUL investment profile, edition 3: proposed sports facility locations, not completed projects.
const proposedSites: Record<string, string[]> = {
  Kyaddondo: ["Ggombe"], Busiro: ["Ssentema"], Gomba: ["Kyegoonza"], Butambala: ["Ssaza"],
  Mawokota: ["Buwama"], Buddu: ["Ssaza"], Kkooki: ["Kandira"], Kabula: ["Kakondo"],
  Ssese: ["Kasekulo"], Mawogola: ["Ssembabule"], Ssingo: ["Busimbi", "Kapeke"],
  Busujju: ["Maanyi"], Buweekula: ["Kaweri"], Buluuli: ["Ssasira"],
  Bulemeezi: ["Bbowa"], Kyaggwe: ["Nakisunga"], Bugerere: ["Ntenjeru"], Buvuma: ["Maggyo"],
};
const localProjects: Partial<Record<string, string[]>> = {
  Busiro: ["Proposed light industrial park at Ssentema"],
  Kyaddondo: ["Kabaka’s Lake tourism and cultural village", "Lubiri redevelopment and proposed teaching hospital"],
  Ssese: ["Ssesse Island agricultural land"],
  Buddu: ["Masaka agricultural campus and housing", "Proposed commercial development at Mukungwe"],
  Ssingo: ["Proposed commercial development at Busimbi"],
  Kyaggwe: ["Granite and mineral resource opportunity", "Kagongo Farm: animal husbandry and agricultural development"],
  Bulemeezi: ["Kyabbugga Farm: crop production and proposed mixed farming"],
};
export const counties = chamberRegions.flatMap(region => region.counties.map(name => ({
  name, slug: countySlug(name), region, sportsSites: proposedSites[name] ?? [], projects: localProjects[name] ?? []
})));
export type CountyProfile = (typeof counties)[number];

// Publicly documented organisations; these are not verified Chamber members.
// County association must be supported by its public address or official geography.
export const publicBusinesses = [
  { name:"Marika Africa Sweets", county:"Kyaddondo", location:"Kawempe, Kampala", sector:"Food manufacturing", description:"Confectionery manufacturer with a publicly listed factory address.", source:"https://marikaafricasweets.com/contactus/" },
  { name:"Footsteps Furniture Company", county:"Kyaddondo", location:"Namanve outlet, Wakiso", sector:"Furniture & retail", description:"Furniture business with a Namanve outlet documented in the Ministry of Trade's business directory.", source:"https://www.mtic.go.ug/wp-content/uploads/2019/09/BUBU-Mag-2025-new_compressed.pdf#page=169" },
  { name:"Ntake Bakery & Company", county:"Buddu", location:"Nyendo, Masaka City", sector:"Food manufacturing", description:"Bakery and snacks business with a branch in Buddu.", source:"https://www.ntakegroup.co/copy-of-jinja-bakery" },
  { name:"Starfly Steel Uganda", county:"Kyaggwe", location:"Seeta, Mukono", sector:"Manufacturing", description:"Steel processing, distribution and industrial products.", source:"https://starflysteel.com/index.htm" },
  { name:"AMSTUS Agro Processing & Export", county:"Kyaggwe", location:"Namanve, Mukono", sector:"Agro-processing", description:"Agricultural processing and produce distribution; its contact page lists premises in Kyaggwe.", source:"https://amstus.co/contact-us/" },
  { name:"Kawie Agriventure", county:"Busiro", location:"Busiro farm", sector:"Agriculture", description:"Agricultural enterprise documenting its banana farm in Busiro.", source:"https://kawieagriventure.com/?service=banana-plantation" },
  { name:"Standard UG", county:"Busiro", location:"Busiro, Wakiso", sector:"Recycling & manufacturing", description:"PET bottle recycling enterprise with a publicly listed Busiro location.", source:"https://standardug.com/contact/" },
  { name:"Tegemea Holdings", county:"Bulemeezi", location:"Bulemeezi coffee demonstration farm", sector:"Agriculture", description:"Agricultural enterprise listing a coffee demonstration farm in Bulemeezi.", source:"https://tegemeaholdings.com/about/" },
  { name:"Mengo Hospital Investment Company", county:"Ssingo", location:"Busimbi, Mityana", sector:"Healthcare & property development", description:"Mengo Hospital documents its investment company’s land and a health centre managed by the hospital in Ssingo.", source:"https://mengohospital.org/mengo-hospital-investment-company/" },
  { name:"Kalangala Infrastructure Services", county:"Ssese", location:"Bugala Island, Kalangala", sector:"Infrastructure & utilities", description:"Island transport and utility infrastructure enterprise described by Uganda Development Corporation.", source:"https://www.udc.go.ug/infrastructure-and-construction/" },
];
export const kingdomEnterprises = [
 {name:"Mwanyi Terimba",sector:"Coffee & agribusiness"},
 {name:"Namulondo Investments",sector:"Real estate & property"},
 {name:"Central Broadcasting Service",sector:"Radio & media"},
 {name:"Buganda Broadcasting Service",sector:"Television & media"},
 {name:"K2 Telecom",sector:"Telecommunications"},
 {name:"Majestic Brands",sector:"Branding & commercial partnerships"},
 {name:"Essuubiryo Zambogo SACCO",sector:"Cooperative finance"},
 {name:"Weerinde Insurance Brokerage Services",sector:"Insurance"},
 {name:"Muteesa I Royal University",sector:"Higher education"},
 {name:"Buganda Royal Institute of Business and Technical Education",sector:"Skills development"},
];
export const royalMarkets = ["Mulago","Dembe","Bwaise","Makerere (Kivvulu)","Nankulabye","Munaku","Namirembe","Katwe","Kibuye"];
const cc = "https://creativecommons.org/licenses/by-sa/4.0/";
export function commonsPhoto(file:string, hash:string, author:string, alt:string, position="center",license="CC BY-SA 4.0"):ChamberPhoto {
  // Explicit verified file paths; use a small preview first and the original only as a fallback.
  const filename=encodeURIComponent(file.replaceAll(" ","_"));
  return {src:`https://thumb.wikimedia.org/wikipedia/commons/thumb/${hash}/${filename}/960px-${filename}`,
    fallbackSources:[`https://upload.wikimedia.org/wikipedia/commons/${hash}/${filename}`],
    alt,position,credit:{author,source:`https://commons.wikimedia.org/wiki/File:${filename}`,license,licenseUrl:license === "CC BY 4.0" ? "https://creativecommons.org/licenses/by/4.0/" : cc}};
}
export const discoveryPhotos = {
  nankulabye: commonsPhoto("Akatale ka Kabaka ake Nankulabye.jpg","2/28","Bukulu Steven","Historical photograph of the Kabaka's market at Nankulabye (2014)"),
  masaka: commonsPhoto("Masaka Central Market in Uganda 01.jpg","2/2c","BalukuBrian","Masaka Central Market, Uganda"),
  kasubi: commonsPhoto("Fruits stall in Kasubi market.jpg","0/08","Bruno ashimwe winks","A fresh produce stall at Kasubi Market, Kampala"),
  lake: commonsPhoto("Kabaka's Lake 2.jpg","4/47","Kateregga1","Kabaka's Lake, Kampala, before any proposed redevelopment"),
  education: commonsPhoto("New face of Makerere University Main Building.jpg","c/cf","Cupcakes45","Makerere University’s Main Building — education sector context, not a proposed BICUL site"),
  media: commonsPhoto("Eddy Kenzo in Record FM Uganda Studio.jpg","d/de","Jiame Josh","Eddy Kenzo in Record FM's Uganda studio — broadcasting sector context, not BBS or K2"),
  hospital: commonsPhoto("Aerial view of old Mulago Hospital in Uganda.jpg","e/ed","Tusk media","Aerial view of Old Mulago Hospital — health infrastructure context, not a proposed BICUL site"),
  property: commonsPhoto("Apartment and office building with car park in Naguru, 2022.jpg","f/f8","Micheal Kaluba","A residential and office building in Naguru, Kampala — contextual real estate, not a BICUL development"),
  dairy: commonsPhoto("Mark Milking.jpg","c/c5","Timothy Akolamazima","Milking a cow on a farm in Uganda"),
  poultry: commonsPhoto("Nabbaale in her broiler poultry farm.jpg","6/62","Emmanuel Ssekaggo","Nabbaale at her broiler poultry farm in Uganda"),
};

export const countyPhotos: Partial<Record<string, ChamberPhoto>> = {
  Ssese: commonsPhoto("Beautiful Scenery of Ssese Islands In Uganda.jpg","f/f6","Jiame Josh","Ssese Islands on Lake Victoria"),
  Buddu: commonsPhoto("Masaka Central Market in Uganda 06.jpg","e/ee","BalukuBrian","Masaka Central Market, photographed in the city"),
  Kyaddondo: commonsPhoto("KAMPALA CITY.jpg","d/d8","Sushil Patel","Busy commercial streets in Kampala (2017)"),
};
