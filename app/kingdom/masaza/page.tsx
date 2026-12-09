import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";
import { MasazaGoogleExplorer } from "../../MasazaGoogleExplorer";

export default function Masaza() {
  return <BlueprintPage leadPhoto={realPhotos.heroLukaya} kingdomTheme="counties"
    eyebrow="Masaza & Gombolola"
    title="The Traditional Counties of Buganda"
    description="Explore the traditional Masaza and the regional identity they represent within the Kingdom of Buganda."
    feature={<MasazaGoogleExplorer />}
    gallery={[{ photo: realPhotos.masazaMap, label: "Reference map showing the traditional counties of Buganda; not present-day administrative districts" }, { photo: realPhotos.bikaTournament, label: "Communities and teams gathered for a Buganda Bika tournament" }, { photo: realPhotos.masazaCup, label: "Team jersey presentation at the Buganda Masaza Cup launch" }]} sections={[
  {
    "eyebrow": "Traditional geography",
    "title": "Understanding the Masaza",
    "text": "Buganda's 18 traditional Masaza form part of its historical and cultural geography. Their boundaries and administration differ from present-day districts.",
    "cards": [
      {
        "title": "Buddu, Bugerere & Bulemeezi",
        "text": "Traditional county names in Buganda's historical geography."
      },
      {
        "title": "Buluuli, Busiro & Busujju",
        "text": "Explore the relationship between the Kingdom's regions and local communities."
      },
      {
        "title": "Other Masaza",
        "text": "Butambala, Buvuma, Buweekula, Gomba, Kabula, Kooki, Kyaddondo, Kyaggwe, Mawogola, Mawokota, Ssese and Ssingo."
      }
    ]
  },
  {
    "eyebrow": "Communities and commerce",
    "title": "Regional communities and commerce",
    "text": "The Masaza provide valuable cultural context for understanding place-based traditions, community links and commercial activity.",
    "cards": [
      {
        "title": "Culture",
        "text": "Explore local heritage and cultural practices.",
        "href": "/kingdom/culture-tourism"
      },
      {
        "title": "Commercial centres",
        "text": "Learn about trading areas and markets without confusing them with traditional county administration.",
        "href": "/commercial-centres"
      }
    ]
  }
]}
    action={{"label":"Explore regional Chamber clusters","href":"/centres"}}
  />;
}
