import { BlueprintPage } from "../BlueprintPage";
import { realPhotos } from "../realPhotos";

export default function Contact() {
  return <BlueprintPage presentation="split" eyebrow="Contact the Chamber" title="Connect with Mengo Chamber" description="For membership, partnership, trade and investment enquiries, please use the Chamber's official communication channels."
     image={realPhotos.chamberInauguration} imageCaption="Mengo Chamber inauguration" sections={[
  {
    "eyebrow": "General enquiries",
    "title": "Contact information",
    "text": "Official telephone, email and office details are awaiting confirmation. For membership, use the online expression of interest when available.",
    "cards": [
      {
        "title": "Membership",
        "text": "Find membership information and submit an expression of interest.",
        "href": "/membership"
      },
      {
        "title": "Partnerships",
        "text": "Discuss potential enterprise, community and institutional partnerships."
      },
      {
        "title": "Trade & investment",
        "text": "Read about investment sectors and trade priorities.",
        "href": "/invest"
      }
    ]
  },
  {
    "eyebrow": "Find out more",
    "title": "Explore the Chamber's work",
    "text": "Learn more about the institution and its priorities before making an enquiry.",
    "cards": [
      {
        "title": "About MCCL",
        "text": "Read about the Chamber's identity and mandate.",
        "href": "/about"
      },
      {
        "title": "Our strategy",
        "text": "Explore enterprise development and trade priorities.",
        "href": "/strategy"
      }
    ]
  }
]} action={{"label":"Explore membership","href":"/membership"}} />;
}
