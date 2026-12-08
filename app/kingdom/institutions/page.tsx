import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";
import { InstitutionDirectory } from "./InstitutionDirectory";

export const metadata = { title: "Schools, Universities & Kingdom Institutions | Mengo Chamber", description: "Discover Buganda’s education institutions, Kingdom agencies, enterprises and community organisations." };

export default function Institutions() {
  return <BlueprintPage presentation="split" kingdomTheme="institutions"
    eyebrow="Kingdom Institutions"
    title="Kingdom Institutions"
    description="Explore the Kingdom’s education institutions, agencies, enterprises and community organisations, from nursery and primary education to universities and economic development."
    feature={<InstitutionDirectory />}
    featurePlacement="after-intro"
    image={realPhotos.budgetAssembly}
    imageCaption="Members assembled in the Buganda Lukiiko during a budget reading."
    gallery={[
      { photo: realPhotos.budgetAddress, label: "The Buganda budget address presented in the Lukiiko" },
      { photo: realPhotos.educationCelebration, label: "Celebration at an education ceremony" },
      { photo: realPhotos.essuubiCommunity, label: "An Essuubi Lyo Zambogo community initiative" },
      { photo: realPhotos.ekisaakaate, label: "The Nnaabagereka presenting the Ekisaakaate programme identity" },
    ]} sections={[
  {
    "eyebrow": "Institutional landscape",
    "title": "Education, media and development",
    "text": "The Kingdom's wider institutional landscape includes cultural bodies and organisations active in education, communication, enterprise and social development.",
    "cards": [
      {
        "title": "Schools & universities",
        "text": "Muteesa I Royal University, Buganda Royal Institute (BRIBTE), Lubiri High School Mengo and Buloba, Lubiri Nnaabagereka Nursery and Primary School, and Bbowa Vocational Secondary School.",
        "href": "/kingdom/institutions#education-institutions"
      },
      {
        "title": "Media and communication",
        "text": "CBS 88.8 FM Ey’Obujjajja, CBS 89.2 FM Emmanduso, BBS Terefayina, BBS Media Lab, K2 Telecom, Gambuuze Online and the Buganda Media Centre.",
        "href": "/kingdom/institutions#media-institutions"
      },
      {
        "title": "Enterprise and development",
        "text": "BICUL, Buganda Land Board, Mwanyi Terimba, Majestic Brands, Kingdom-linked cooperatives and other commercial institutions.",
        "href": "/kingdom/institutions#enterprise-institutions"
      },
      {
        "title": "Culture and community organisations",
        "text": "Kabaka Foundation, Nnaabagereka Development Foundation, BUCADEF, Nkuluze and other heritage and development organisations.",
        "href": "/kingdom/institutions#development-institutions"
      }
    ]
  },
  {
    "eyebrow": "Explore more",
    "title": "Institutional and business connections",
    "text": "The Chamber focuses on commercial connections and support, while the Kingdom's cultural and other institutions retain their distinct responsibilities.",
    "cards": [
      {
        "title": "The Chamber",
        "text": "Learn about MCCL and its mandate.",
        "href": "/about"
      },
      {
        "title": "The economy",
        "text": "Explore economic sectors across Buganda.",
        "href": "/economy"
      }
    ]
  }
]}
    action={{"label":"Explore the economy","href":"/economy"}}
  />;
}
