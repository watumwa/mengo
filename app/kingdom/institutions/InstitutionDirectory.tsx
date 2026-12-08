"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Building2, GraduationCap, Landmark, Search, BookOpen, Radio, HeartHandshake, MapPin, BriefcaseBusiness } from "lucide-react";
import { institutions } from "./institutionData";
import { mediaDetails } from "./mediaDetails";
import { institutionPhotos, type InstitutionPhoto } from "./institutionPhotos";
import styles from "./institutions.module.css";

const categories = ["All", "Schools", "Higher education", "Education support", "Enterprise & finance", "Land & property", "Media & technology", "Culture & development"];
const groups = [
  { id: "education-institutions", title: "Schools, universities & education support", categories: ["Schools", "Higher education", "Education support"] },
  { id: "enterprise-institutions", title: "Enterprise, finance, land & property", categories: ["Enterprise & finance", "Land & property"] },
  { id: "media-institutions", title: "Media & communication", categories: ["Media & technology"] },
  { id: "development-institutions", title: "Culture & community development", categories: ["Culture & development"] },
];
const icons = { Schools: BookOpen, "Higher education": GraduationCap, "Education support": GraduationCap, "Enterprise & finance": BriefcaseBusiness, "Land & property": Landmark, "Media & technology": Radio, "Culture & development": HeartHandshake };

function InstitutionImage({ photo }: { photo: InstitutionPhoto }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <figure className={`${styles.photo}${photo.fit === "contain" ? " "+styles.photoContain : ""}`}>
    <img src={photo.src} alt={photo.alt} width={960} height={640} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)} />
    <figcaption>{photo.alt}. {photo.source ? <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : photo.credit}{photo.license && <> · <a href={photo.license} target="_blank" rel="noopener noreferrer">Licence</a> · fitted to frame</>}</figcaption>
  </figure>;
}

export function InstitutionDirectory() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [relationship, setRelationship] = useState("All");
  useEffect(() => {
    const resetForSection = () => {
      if (groups.some(group => "#"+group.id === window.location.hash)) { setCategory("All"); setQuery(""); setRelationship("All"); }
    };
    window.addEventListener("hashchange", resetForSection);
    return () => window.removeEventListener("hashchange", resetForSection);
  }, []);
  const filtered = institutions.filter(item => (category === "All" || item.category === category) && (relationship === "All" || (relationship === "KEF participants" ? item.relationship === "KEF participation" : item.relationship !== "KEF participation")) && [item.name,item.category,item.location,item.description,item.relationship,...(mediaDetails[item.name] ?? []).map(service=>service.title+" "+service.text)].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const renderCard = (item: (typeof institutions)[number]) => { const Icon=icons[item.category as keyof typeof icons] || Building2; return <article className={styles.card} key={item.name}>
    {institutionPhotos[item.name] && <InstitutionImage photo={institutionPhotos[item.name]} />}
    <div className={styles.meta}><span className={styles.icon}><Icon size={24} strokeWidth={1.7} aria-hidden="true"/></span><span className={styles.category}>{item.category}</span></div>
    <h3>{item.name}</h3><p className={styles.relation}>{item.relationship === "KEF participation" ? "Named in KEF reporting" : item.relationship}</p>
    {item.location && <p className={styles.location}><MapPin size={15} aria-hidden="true"/>{item.location}</p>}
    <p className={styles.description}>{item.description}</p>
    {mediaDetails[item.name] && <div className={styles.mediaServices}>{mediaDetails[item.name].map(service=><div className={styles.mediaService} key={service.title}><h4>{service.title}</h4><p>{service.text}</p><a href={service.href} target="_blank" rel="noopener noreferrer">{service.linkLabel} <ArrowUpRight size={14} aria-hidden="true"/></a></div>)}</div>}
    <div className={styles.links}>{item.website && <a href={item.website} target="_blank" rel="noopener noreferrer">Institution website <ArrowUpRight size={15} aria-hidden="true"/></a>}<a href={item.source} target="_blank" rel="noopener noreferrer">Source information <ArrowUpRight size={15} aria-hidden="true"/></a></div>
  </article>; };
  return <section className={styles.directory} id="institution-directory" aria-labelledby="directory-title">
    <div className="bp-shell">
      <div className={styles.heading}>
        <div><p className={styles.kicker}>Education and institutional development</p><h2 id="directory-title">Explore the institutions of Buganda</h2></div>
        <p>Discover Kingdom schools, higher education, agencies and organisations, alongside institutions named in the Kabaka Education Fund's public reporting.</p>
      </div>
      <div className={styles.controls}>
        <label className={styles.search}><span>Search institutions</span><span className={styles.inputWrap}><Search size={18} aria-hidden="true"/><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, sector or location" /></span></label>
        <label className={styles.relationship}><span>Institutional relationship</span><select value={relationship} onChange={event=>setRelationship(event.target.value)}><option>All</option><option>Kingdom institutions & initiatives</option><option>KEF participants</option></select></label>
      </div>
      <div className={styles.categories} role="group" aria-label="Filter by sector">{categories.map(item=><button key={item} type="button" aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div>
      <p className={styles.count} aria-live="polite">{filtered.length} of {institutions.length} directory entries</p>
      {groups.map(group=>{const matches=filtered.filter(item=>group.categories.includes(item.category));return <section key={group.id} id={group.id} className={styles.group} aria-labelledby={group.id+"-heading"}>
        <h3 id={group.id+"-heading"} className={styles.groupHeading}>{group.title}</h3>
        {matches.length > 0 ? <div className={styles.grid}>{matches.map(renderCard)}</div> : <p className={styles.groupEmpty}>No matching entries in this section.</p>}
      </section>})}
      {filtered.length===0 && <div className={styles.empty}><h3>No institutions match your search</h3><button type="button" onClick={()=>{setQuery("");setCategory("All");setRelationship("All")}}>Clear filters</button></div>}
      <aside className={styles.note}><h3>Institutional information</h3><p>Entries are based on the Kingdom's public agency directory, BICUL and official education reporting. Inclusion in Kabaka Education Fund reporting does not establish Kingdom ownership, current partnership terms or eligibility for financial assistance. Confirm admissions and services directly with each institution.</p><a href="https://buganda.or.ug/agencies/" target="_blank" rel="noopener noreferrer">Official Kingdom agency directory <ArrowUpRight size={16} aria-hidden="true"/></a><a href="https://bicul.co.ug/subsidiaries/" target="_blank" rel="noopener noreferrer">BICUL institutional directory <ArrowUpRight size={16} aria-hidden="true"/></a></aside>
    </div>
  </section>
}
