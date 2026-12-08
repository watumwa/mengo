import { BlueprintPage } from "../BlueprintPage";
import { realPhotos } from "../realPhotos";

export default function Opportunities(){
 return <BlueprintPage presentation="feature" eyebrow="Market Opportunities" title="Trade, Markets & Partnerships" description="Explore the different ways enterprises can develop commercial relationships and reach new markets." image={realPhotos.marketStalls} imageCaption="A covered market aisle with traders and goods." gallery={[{ photo: realPhotos.businessForum, label: "Trade and enterprise discussions at the BBS Business Forum" }, { photo: realPhotos.coffeeProducts, label: "Value-added coffee products from Mwanyi Terimba" }]} sections={[
  {
    "eyebrow": "Business opportunities",
    "title": "Connections across the value chain",
    "text": "Market access often depends on clear product standards, reliable suppliers, distribution networks and the right business relationships.",
    "cards": [
      {
        "title": "Buyer–supplier links",
        "text": "Connections between producers, distributors, retailers and service providers."
      },
      {
        "title": "Business partnerships",
        "text": "Collaboration in areas such as processing, logistics, technology and skills."
      },
      {
        "title": "Trade readiness",
        "text": "Information, standards, packaging and commercial preparation for wider markets."
      }
    ]
  },
  {
    "eyebrow": "Opportunity notices",
    "title": "Current opportunity notices",
    "text": "There are no independently verified live offers or tenders listed in this section at present. Confirm any specific commercial opportunity with the organisation issuing it.",
    "cards": [
      {
        "title": "Economic sectors",
        "text": "Discover sector-level business opportunities.",
        "href": "/economy/sectors"
      },
      {
        "title": "Investment",
        "text": "Explore investment themes and Chamber priorities.",
        "href": "/invest"
      }
    ]
  }
]} action={{"label":"Explore trade & investment","href":"/invest"}} />;
}
