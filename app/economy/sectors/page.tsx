import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";
import { AgricultureSection } from "./AgricultureSection";

export default function EconomySectors() {
  return <BlueprintPage leadPhoto={realPhotos.homeCoffeeProcessing} presentation="feature" feature={<AgricultureSection />} featurePlacement="after-intro" eyebrow="Economic Sectors" title="Industries & Enterprise" description="An introduction to the sectors that support trade, jobs, community life and investment across Buganda."
     image={realPhotos.pewosaAgriculture} imageCaption="Agricultural demonstration at a CBS PEWOSA programme." sections={[
  {
    "eyebrow": "Core sectors",
    "title": "A diverse commercial landscape",
    "text": "Businesses of different sizes and specialisations contribute to local production, employment and access to essential services.",
    "cards": [
      {
        "title": "Agriculture & agribusiness",
        "photo": realPhotos.sectorAgriculture,
        "text": "Coffee, matooke, food crops, livestock, fisheries, processing and cooperative enterprise.",
        "href": "/economy/sectors#agriculture"
      },
      {
        "title": "Education & skills",
        "photo": realPhotos.sectorEducation,
        "text": "Muteesa I Royal University, Buganda Royal Institute and Kingdom schools contribute to education and skills development.",
        "href": "/kingdom/institutions#education-institutions"
      },
      {
        "title": "Healthcare & community services",
        "photo": realPhotos.sectorHealthcare,
        "text": "Kingdom-led healthcare development includes the Kabaka Muteesa II Health Centre IV in Busiimbi, Ssingo, handed over to Mengo Hospital for management. Healthcare and community services support local livelihoods and related enterprises.",
        "href": "/centres/ssingo#healthcare-development"
      },
      {
        "title": "Property & infrastructure",
        "photo": realPhotos.sectorInfrastructure,
        "text": "Construction, transport, property services and infrastructure development."
      },
      {
        "title": "Media & ICT",
        "photo": realPhotos.sectorMedia,
        "text": "Radio (CBS 88.8 and 89.2 FM), television (BBS Terefayina), media production, telecommunications (K2 Telecom), digital publishing (Gambuuze Online) and official Kingdom communications.",
        "href": "/kingdom/institutions#media-institutions"
      },
      {
        "title": "Tourism & hospitality",
        "photo": realPhotos.sectorTourism,
        "text": "Heritage, destinations, hospitality and visitor services, including Kabaka’s Lake, royal palaces and sacred sites.",
        "href": "/kingdom/culture-tourism#heritage-destinations"
      }
    ]
  },
  {
    "eyebrow": "Business connections",
    "title": "From sectors to market access",
    "text": "The Chamber seeks to encourage connections among entrepreneurs, investors and service providers, with particular attention to trade and enterprise growth.",
    "cards": [
      {
        "title": "Explore trade",
        "text": "Learn about the Chamber's trade and investment focus.",
        "href": "/invest"
      },
      {
        "title": "Business services",
        "text": "Explore the support areas relevant to enterprise growth.",
        "href": "/services"
      }
    ]
  }
]} action={{"label":"Discover the Chamber","href":"/about"}} />;
}

