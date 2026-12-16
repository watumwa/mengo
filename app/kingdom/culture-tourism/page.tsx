import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";
import { HeritageDestinations } from "./HeritageDestinations";
import { heritagePhotoSources } from "./heritagePhotoSources";

export default function CultureTourism() {
  const danceSources = heritagePhotoSources("Kiganda traditional dance during a buganda function7.jpg");
  return <BlueprintPage leadPhoto={{ ...realPhotos.heroKigandaDance, src: danceSources[0] ?? realPhotos.heroKigandaDance.src, fallbackSources: danceSources.slice(1) }} presentation="feature" kingdomTheme="culture"
    eyebrow="Culture & Tourism"
    title="Discover Buganda’s Heritage & Tourism"
    description="Discover royal palaces, Kabaka’s Lake, sacred tombs, coronation grounds, waterfalls and the living traditions of the Kingdom."
    feature={<HeritageDestinations />}
    image={realPhotos.culturalPerformance}
    imageCaption="Performers in traditional dress at a cultural gathering."
    source={{"label":"Visit the official Kingdom website","href":"https://buganda.or.ug/"}}
    gallery={[
      { photo: realPhotos.muslimDinner, label: "Guests gathered at a Buganda Muslim community dinner" },
      { photo: realPhotos.enkuuka, label: "A community gathering at CBS Enkuuka" },
    ]} sections={[
  {
    "eyebrow": "Places and traditions",
    "title": "Historic places and living traditions",
    "text": "Buganda's cultural landscape includes important places such as Bulange and the Kasubi Tombs, alongside traditions sustained through community life.",
    "cards": [
      {
        "title": "Heritage sites",
        "text": "Discover locations that reflect Buganda's historical and cultural identity."
      },
      {
        "title": "CBS Enkuuka",
        "text": "The annual celebration and the Kabaka’s ceremonial opening of the new year.",
        "href": "/kingdom/culture-tourism/enkuuka"
      },
      {
        "title": "Language and tradition",
        "text": "Luganda, customary practices and shared heritage remain central to community life."
      },
      {
        "title": "Dress and craft",
        "text": "Traditional clothing and craftsmanship express cultural identity across generations."
      }
    ]
  },
  {
    "eyebrow": "Visiting respectfully",
    "title": "Visitor guidance",
    "text": "Cultural experiences are most meaningful when the people, places and traditions are represented accurately and respectfully.",
    "cards": [
      {
        "title": "Heritage information",
        "text": "Use the official Kingdom channels for the latest visitor guidance."
      },
      {
        "title": "Related places",
        "text": "Explore Masaza and local cultural geography.",
        "href": "/kingdom/masaza"
      }
    ]
  }
]}
    action={{"label":"Explore Buganda's heritage","href":"/kingdom/history"}}
  />;
}
