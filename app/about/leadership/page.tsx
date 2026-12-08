import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, UserRound } from "lucide-react";
import { Shell } from "../../components";
import { ResponsivePhoto } from "../../ResponsivePhoto";
import { realPhotos, type ChamberPhoto } from "../../realPhotos";
import "./leadership.css";

type Leader = { name: string; role: string; photo?: ChamberPhoto; affiliation?: string };

const chair: Leader = { name: "Omuk. John Fred Freeman Kiyimba", role: "Chairman", photo: realPhotos.chamberChairKiyimba };
const vice: Leader = { name: "Owek. Steven Kayiwa", role: "Vice Chairman", photo: realPhotos.chamberViceChairKayiwa };
const members: Leader[] = [
  { name: "Omuk. Sarah Kironde Ssemanda", role: "Board Member", photo: realPhotos.chamberMemberSarahSsemanda },
  { name: "Owek. Ritah Namyalo Waggwa", role: "Board Member" },
  { name: "Omuk. Robert Nsereko", role: "Board Member" },
  { name: "Muk. Mugere Musa", role: "Board Member", photo: realPhotos.chamberMemberMusaMugere },
];
const secretary: Leader = { name: "Francis Asisi Kimbowa", role: "Company Secretary", affiliation: "Buganda Royal Law Chambers" };

function Portrait({ leader, featured = false }: { leader: Leader; featured?: boolean }) {
  if (!leader.photo) return <div className="mcl-portrait mcl-portrait--missing"><UserRound size={38} strokeWidth={1.15} aria-hidden="true"/><span>Portrait unavailable</span></div>;
  return <figure className="mcl-portrait">
    <Image src={leader.photo.src.replace(/\.(jpg|webp)$/, "-white.svg")} alt={leader.photo.alt} fill unoptimized
      sizes={featured ? "(max-width: 600px) 90vw, 380px" : "(max-width: 520px) 40vw, (max-width: 1050px) 45vw, 280px"}
      priority={featured && leader.role === "Chairman"}
      style={{ objectFit: "contain", objectPosition: "center", backgroundColor: "#ffffff" }} />
  </figure>;
}

function Profile({ leader, featured = false }: { leader: Leader; featured?: boolean }) {
  return <article className={"mcl-profile" + (featured ? " mcl-profile--featured" : "") + (leader.role === "Chairman" ? " mcl-profile--chair" : "")}>
    <Portrait leader={leader} featured={featured}/>
    <div className="mcl-profile-copy">
      <p className="mcl-position">{leader.role}</p>
      <h3>{leader.name}</h3>
      {featured && <p className="mcl-affiliation">Mengo Chamber of Commerce Limited</p>}
    </div>
  </article>;
}

export const metadata: Metadata = {
  title: "Leadership & Governance | Mengo Chamber of Commerce Limited",
  description: "Meet the Chairman, Vice Chairman, Board members and Secretary of Mengo Chamber of Commerce Limited.",
};

export default function Leadership() {
  const secretaryPhoto = "/images/leadership/chamber/francis-asisi-kimbowa.webp";
  const hasSecretaryPhoto = existsSync(join(process.cwd(), "public", secretaryPhoto.slice(1)));
  return <Shell>
    <main className="mcl-page">
      <header className="mcl-intro"><div className="bp-shell">
        <nav className="mcl-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/about">Chamber</Link><span aria-hidden="true">/</span><span aria-current="page">Leadership</span></nav>
        <div className="mcl-intro-grid">
          <div><p className="mcl-eyebrow">Mengo Chamber of Commerce Limited</p><h1>Leadership &amp; Governance</h1><div className="mcl-accent" aria-hidden="true"/></div>
          <p>Meet the Chairman, Vice Chairman, Board members and Secretary of Mengo Chamber of Commerce Limited.</p>
        </div>
      </div></header>

      <section className="mcl-structure" aria-labelledby="mcl-executive-title"><div className="bp-shell">
        <div className="mcl-section-heading"><h2 id="mcl-executive-title">Chairman</h2></div>
        <div className="mcl-chair-feature"><Profile leader={chair} featured/></div>
        <section className="mcl-vice-section" aria-labelledby="mcl-vice-title">
          <div className="mcl-section-heading"><h2 id="mcl-vice-title">Vice Chairman</h2></div>
          <div className="mcl-vice-feature"><Profile leader={vice} featured/></div>
        </section>
      </div></section>

      <section className="mcl-board" aria-labelledby="mcl-board-title"><div className="bp-shell">
        <div className="mcl-section-heading"><h2 id="mcl-board-title">Board members</h2></div>
        <div className="mcl-member-grid">{members.map(leader => <Profile key={leader.name} leader={leader}/>)}</div>
        <section className="mcl-secretary" aria-labelledby="mcl-secretary-title">
          <div><h2 id="mcl-secretary-title">Company Secretary</h2></div>
          <article className="mcl-secretary-profile">
            {hasSecretaryPhoto ? <figure className="mcl-secretary-portrait"><Image src={secretaryPhoto} alt="Portrait of Francis Asisi Kimbowa, Company Secretary" fill sizes="(max-width:520px) 35vw, 150px" style={{ objectFit: "contain", objectPosition: "center", backgroundColor: "#fff" }} /></figure> : <div className="mcl-secretary-symbol" aria-hidden="true"><UserRound size={30} strokeWidth={1.25}/></div>}
            <div><p className="mcl-position">{secretary.role}</p><h3>{secretary.name}</h3><p className="mcl-affiliation">{secretary.affiliation}</p></div>
          </article>
        </section>
      </div></section>

      <section className="mcl-inauguration" aria-labelledby="mcl-inauguration-title"><div className="bp-shell mcl-story-grid">
        <figure className="mcl-group-photo"><ResponsivePhoto photo={realPhotos.chamberInauguration} width={1000} height={650} sizes="(max-width:760px) 100vw, 58vw"/><figcaption>Group photograph from the inauguration of Mengo Chamber of Commerce Limited.</figcaption></figure>
        <div><h2 id="mcl-inauguration-title">The Chamber’s inauguration</h2><p>Explore the Chamber’s mandate, values and approach to connecting enterprises and supporting business growth.</p><Link className="mcl-text-link" href="/about">Our story &amp; mandate <ArrowRight size={16} aria-hidden="true"/></Link></div>
      </div></section>

      <section className="mcl-governance" aria-labelledby="mcl-governance-title"><div className="bp-shell mcl-governance-grid">
        <div><p className="mcl-eyebrow">Institutional accountability</p><h2 id="mcl-governance-title">Corporate governance</h2><p>Learn more about the Chamber’s governance framework and contact its office for institutional enquiries.</p></div>
        <div className="mcl-governance-links"><Link href="/governance">Governance &amp; accountability <ArrowUpRight size={18} aria-hidden="true"/></Link><Link href="/contact">Contact the Chamber <ArrowRight size={18} aria-hidden="true"/></Link></div>
      </div></section>
    </main>
  </Shell>;
}
