import Image from "next/image";
import { BlueprintPage } from "../BlueprintPage";
import { whatsappContact } from "../social-links";
import styles from "./contact.module.css";
import { realPhotos } from "../realPhotos";

function ContactWhatsApp() {
  const icon = <Image src={whatsappContact.icon} alt="" width={32} height={32} unoptimized />;

  if (whatsappContact.href) {
    return (
      <a
        className={styles.whatsapp}
        href={whatsappContact.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Mengo Chamber of Commerce on WhatsApp (opens in a new tab)"
        title="Contact the Chamber on WhatsApp"
      >
        {icon}
      </a>
    );
  }

  return (
    <span
      className={styles.whatsapp}
      role="img"
      aria-label="WhatsApp contact link coming soon"
      title="WhatsApp contact link coming soon"
    >
      {icon}
    </span>
  );
}

export default function Contact() {
  return <BlueprintPage presentation="split" eyebrow="Contact the Chamber" title="Connect with Mengo Chamber" description="For membership, partnership, trade and investment enquiries, please use the Chamber's official communication channels."
     leadPhoto={realPhotos.bulangeContact} feature={<ContactWhatsApp />} sections={[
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
]} action={{ label: "Explore membership", href: "/membership", photo: realPhotos.ceoRetreatGroup }} />;
}
