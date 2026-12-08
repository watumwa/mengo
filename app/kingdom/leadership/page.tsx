import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";

export default function KingdomLeadership() {
  return <BlueprintPage presentation="split" kingdomTheme="leadership"
    eyebrow="Kingdom Leadership"
    title="Leadership of the Kingdom"
    description="An introduction to the institutions and traditional leadership structures of the Kingdom of Buganda."
    heroImage={realPhotos.kabakaPalaceHero}
    image={realPhotos.kabakaPortrait}
    imageCaption="The Kabaka in ceremonial attire."
    source={{"label":"Official Kingdom website","href":"https://buganda.or.ug/"}}
    gallery={[
      { photo: realPhotos.katikkiroPortrait, label: "Owek. Charles Peter Mayiga, Katikkiro of Buganda" },
      { photo: realPhotos.lukiikoAssembly, label: "Members seated in the Buganda Lukiiko" },
      { photo: realPhotos.ceoRetreatGroup, label: "Kingdom leaders and participants at the Buganda CEOs Retreat" },
      { photo: realPhotos.ceoRetreatSession, label: "Strategic dialogue at the Buganda CEOs Retreat" },
    ]} sections={[
  {
    "eyebrow": "Traditional leadership",
    "title": "The Kabaka and royal institutions",
    "text": "The Kabaka is central to Buganda's traditional monarchy. The Katikkiro and the Lukiiko are among the institutions associated with the Kingdom's administration and public life.",
    "cards": [
      {
        "title": "The Kabaka",
        "text": "The Kingdom's traditional monarch and a central symbol of cultural identity."
      },
      {
        "title": "The Katikkiro",
        "text": "The office associated with coordinating the Kingdom's administration."
      },
      {
        "title": "The Lukiiko",
        "text": "An important institution within the Kingdom's public and administrative life."
      }
    ]
  },
  {
    "eyebrow": "Traditional administration",
    "title": "Masaza and Gombolola",
    "text": "Traditional county and subcounty structures help explain Buganda's historical and cultural geography. They should not be confused with Uganda's current district administration.",
    "cards": [
      {
        "title": "Masaza",
        "text": "Explore the traditional counties of Buganda.",
        "href": "/kingdom/masaza"
      },
      {
        "title": "Official information",
        "text": "For current officeholders and formal institutional details, consult the Kingdom's official channels."
      }
    ]
  }
]}
    action={{"label":"Explore Masaza","href":"/kingdom/masaza"}}
  />;
}
