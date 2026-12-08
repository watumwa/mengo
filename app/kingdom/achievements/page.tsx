import { BlueprintPage } from "../../BlueprintPage";
import { realPhotos } from "../../realPhotos";

export default function Achievements() {
  return <BlueprintPage presentation="journal" kingdomTheme="development"
    eyebrow="Kingdom Development"
    title="Community & Economic Development"
    description="Explore the themes connecting enterprise, institutions and community development across Buganda."
    image={realPhotos.birthdayRunLaunch} imageCaption="The official launch of the Kabaka Birthday Run." gallery={[
      { photo: realPhotos.birthdayRunGroup, label: "Community health advocates at the Kabaka Birthday Run" },
      { photo: realPhotos.educationCelebration, label: "Graduates celebrating an education milestone" },
      { photo: realPhotos.youthInitiative, label: "Leaders and young people at a Buganda youth initiative" },
      { photo: realPhotos.oluwaloCeremony, label: "A community contribution recognised at an Oluwalo event" },
    ]} sections={[
  {
    "eyebrow": "Areas of contribution",
    "title": "Community development priorities",
    "text": "Agriculture, education, health, heritage, enterprise and infrastructure are important areas for community livelihoods and institutional engagement.",
    "cards": [
      {
        "title": "Agriculture and enterprise",
        "text": "Mwanyi Terimba and other Kingdom-linked enterprises contribute to value addition, trade and community enterprise.",
        "href": "/kingdom/institutions#enterprise-institutions"
      },
      {
        "title": "Education and skills",
        "text": "Muteesa I Royal University, Buganda Royal Institute and Kingdom schools support education and skills development.",
        "href": "/kingdom/institutions#education-institutions"
      },
      {
        "title": "Culture and tourism",
        "text": "Heritage conservation and visitor activity contribute to Buganda's social and economic landscape.",
        "href": "/kingdom/culture-tourism#heritage-destinations"
      }
    ]
  },
  {
    "eyebrow": "Chamber connections",
    "title": "The Chamber’s role in development",
    "text": "The Chamber's role is to help promote commerce and business participation. Programme achievements should be attributed to the organisations responsible for them.",
    "cards": [
      {
        "title": "Business services",
        "text": "Explore enterprise support priorities.",
        "href": "/services"
      },
      {
        "title": "Economic sectors",
        "text": "Discover sectors connected to local development.",
        "href": "/economy/sectors"
      }
    ]
  }
]}
    action={{"label":"Explore economic sectors","href":"/economy/sectors"}}
  />;
}
