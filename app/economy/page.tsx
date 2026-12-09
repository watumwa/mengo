import { BlueprintPage } from "../BlueprintPage";
import { realPhotos } from "../realPhotos";

export default function Economy() {
  return <BlueprintPage leadPhoto={realPhotos.heroKasubiMarket} presentation="split" eyebrow="Buganda Economy" title="Enterprise Across Buganda" description="Agriculture, trade, manufacturing, tourism and services connect communities and markets throughout Buganda."
    image={realPhotos.coffeeContainer} imageCaption="Coffee sacks stacked in a shipping container at Mwanyi Terimba." gallery={[{ photo: realPhotos.pewosaAgriculture, label: "Agricultural seedlings at a CBS PEWOSA demonstration" }, { photo: realPhotos.k2Launch, label: "Enterprise gathering at a K2 Telecom event" }]} sections={[
  {
    "eyebrow": "Economic activity",
    "title": "Key economic sectors",
    "text": "Buganda's economy brings together a wide range of enterprises, from small traders and farming communities to manufacturers and service providers.",
    "cards": [
      {
        "title": "Agriculture & agribusiness",
        "text": "Coffee, food crops, livestock, fisheries and agricultural value chains from production to market.",
        "href": "/economy/sectors#agriculture"
      },
      {
        "title": "Trade & services",
        "text": "Wholesale, retail, transport, finance and other services serving households and enterprises."
      },
      {
        "title": "Industry & innovation",
        "text": "Manufacturing, technology, training and growing enterprise capability."
      },
      {
        "title": "Media & communications",
        "text": "Radio, television, advertising, digital content production and mobile connectivity.",
        "href": "/kingdom/institutions#media-institutions"
      }
    ]
  },
  {
    "eyebrow": "Explore opportunities",
    "title": "Business networks and markets",
    "text": "The Chamber's priorities include stronger market linkages, enterprise development and useful business information.",
    "cards": [
      {
        "title": "Economic sectors",
        "text": "Explore the industries shaping local business.",
        "href": "/economy/sectors"
      },
      {
        "title": "Commercial centres",
        "text": "Learn about markets and trading areas.",
        "href": "/commercial-centres"
      },
      {
        "title": "Cooperatives",
        "text": "Understand the place of SACCOs and producer groups.",
        "href": "/cooperatives"
      }
    ]
  }
]} action={{"label":"Explore economic sectors","href":"/economy/sectors"}} />;
}
