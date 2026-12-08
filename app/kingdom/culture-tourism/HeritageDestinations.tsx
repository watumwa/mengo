import { ArrowUpRight, MapPin } from "lucide-react";
import styles from "./destinations.module.css";

type Destination = { title: string; area: string; category: string; description: string; source: string; photo?: { file: string; author: string; license: string } };
const destinations: Destination[] = [
  {
    "title": "Kabaka’s Lake (Ennyanja ya Kabaka)",
    "area": "Ndeeba, Kampala",
    "category": "Royal landmarks",
    "description": "The artificial lake commissioned by Kabaka Mwanga II in the 1880s is a landmark of royal history and collective enterprise.",
    "source": "https://visitkampala.kcca.go.ug/business_details/kabakas-lake",
    "photo": {
      "file": "Kabaka's Lake 2.jpg",
      "author": "Kateregga1",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Kasubi Royal Tombs",
    "area": "Kasubi, Kampala",
    "category": "Royal tombs",
    "description": "A UNESCO World Heritage Site housing the burial grounds of four Kabakas. Its traditional architecture and sacred practices are central to Buganda’s heritage.",
    "source": "https://whc.unesco.org/en/list/1022/",
    "photo": {
      "file": "Royal Kasubi tombs in Kampala.jpg",
      "author": "Samson Ssemakadde",
      "license": "CC0 1.0"
    }
  },
  {
    "title": "Lubiri & Twekobe Palace",
    "area": "Mengo, Kampala",
    "category": "Royal landmarks",
    "description": "The royal palace compound is a significant landmark of Buganda’s monarchy and political history.",
    "source": "https://visitkampala.kcca.go.ug/business_details/kabakas-palace-officebulange-and-royal-mile",
    "photo": {
      "file": "Twekobe.jpg",
      "author": "Kateregga1",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Bulange",
    "area": "Mengo, Kampala",
    "category": "Royal landmarks",
    "description": "The seat of the Kingdom’s administration and the Buganda Lukiiko, linked to the palace by the Royal Mile.",
    "source": "https://visitkampala.kcca.go.ug/business_details/kabakas-palace-officebulange-and-royal-mile",
    "photo": {
      "file": "Bulange Mengo.jpg",
      "author": "Alvinategyeka",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Wamala Royal Tombs",
    "area": "Wakiso",
    "category": "Royal tombs",
    "description": "The sacred resting place of Ssekabaka Ssuuna II, with traditional thatched architecture and royal heritage.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/",
    "photo": {
      "file": "Wamala's tombs.jpg",
      "author": "Kateregga1",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Ssezibwa Falls",
    "area": "Mukono",
    "category": "Natural & cultural heritage",
    "description": "A waterfall and cultural landscape associated with Buganda’s oral traditions, offering a connection between nature and heritage.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/",
    "photo": {
      "file": "Ssezibwa Falls, Mukono District, Uganda.jpg",
      "author": "Ssemmanda will",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Naggalabi Buddo Coronation Site",
    "area": "Buddo, Wakiso",
    "category": "Royal landmarks",
    "description": "The traditional coronation grounds of the Kabakas, including the site of the 1993 coronation of Kabaka Ronald Muwenda Mutebi II.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/"
  },
  {
    "title": "Royal Mile (Kabaka Anjagala Road)",
    "area": "Mengo, Kampala",
    "category": "Royal landmarks",
    "description": "The historic ceremonial route connecting Lubiri and Bulange.",
    "source": "https://visitkampala.kcca.go.ug/business_details/kabakas-palace-officebulange-and-royal-mile"
  },
  {
    "title": "Nnamasole Kanyange Cultural Centre",
    "area": "Kagoma, Wakiso",
    "category": "Royal tombs",
    "description": "A heritage site commemorating Nnamasole Kanyange, mother of Kabaka Ssuuna II, near Wamala.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/"
  },
  {
    "title": "Katereke Prison Ditch",
    "area": "Nsangi, Wakiso",
    "category": "Historical sites",
    "description": "A historic earthwork associated with the reign of Kabaka Kalema and a period of royal succession conflict.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/",
    "photo": {
      "file": "Kalema's Komera katereke prison ditch in Nsangi, Uganda.jpg",
      "author": "Jim Joel",
      "license": "CC BY-SA 4.0"
    }
  },
  {
    "title": "Ekisakatte Tourism Site – Kiranongo",
    "area": "Kiranongo",
    "category": "Living heritage",
    "description": "A cultural learning site associated with traditional preparation for leadership and the preservation of Kiganda customs.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/"
  },
  {
    "title": "Nnamasole Baagalayaze Tombs",
    "area": "Mpererwe, Kampala area",
    "category": "Royal tombs",
    "description": "The resting place of the mother of Kabaka Mwanga II and a centre of cultural remembrance.",
    "source": "https://www.kf.or.ug/kabakas-trail-2/"
  },
  {
    "title": "Bamunanika Tombs",
    "area": "Luweero",
    "category": "Royal tombs",
    "description": "A royal heritage site recognised by the Kingdom for its historical and ceremonial associations.",
    "source": "https://buganda.or.ug/royal-tombs/"
  },
  {
    "title": "Nabulagala royal heritage sites",
    "area": "Nabulagala",
    "category": "Royal tombs",
    "description": "Royal burial sites linked to members of the royal family and Buganda’s customary heritage.",
    "source": "https://buganda.or.ug/royal-tombs/"
  },
  {
    "title": "Masaja royal heritage sites",
    "area": "Masaja",
    "category": "Royal tombs",
    "description": "Royal burial grounds identified by the Kingdom among its wider heritage sites.",
    "source": "https://buganda.or.ug/royal-tombs/"
  }
];

const commons = (file: string) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(file.replaceAll(" ", "_"));
const thumbnail = (file: string) => "https://commons.wikimedia.org/wiki/Special:Redirect/file/" + encodeURIComponent(file.replaceAll(" ", "_")) + "?width=960";
const licence = (value: string) => value === "CC0 1.0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : "https://creativecommons.org/licenses/by-sa/4.0/";

export function HeritageDestinations() {
  const featured = destinations.filter(site => site.photo);
  const further = destinations.filter(site => !site.photo);
  return <section className={styles.directory} id="heritage-destinations" aria-labelledby="destinations-heading">
    <div className="bp-shell">
      <div className={styles.heading}>
        <div><p className={styles.kicker}>Explore Buganda</p><h2 id="destinations-heading">Heritage destinations</h2></div>
        <p>Discover royal landmarks, sacred sites and cultural landscapes, including the seven sites of the Kabaka’s Trail.</p>
      </div>
      <div className={styles.grid}>
        {featured.map(site => <article className={styles.card} key={site.title}>
          {site.photo && <figure><img src={thumbnail(site.photo.file)} alt={site.title} width={960} height={640} loading="lazy" decoding="async" /><figcaption><a href={commons(site.photo.file)} target="_blank" rel="noopener noreferrer">{site.photo.author}</a> · <a href={licence(site.photo.license)} target="_blank" rel="noopener noreferrer">{site.photo.license}</a> · image fitted to frame</figcaption></figure>}
          <div className={styles.copy}><p className={styles.kicker}>{site.category}</p><h3>{site.title}</h3><p className={styles.location}><MapPin size={15} aria-hidden="true" />{site.area}</p><p>{site.description}</p><a className={styles.source} href={site.source} target="_blank" rel="noopener noreferrer">Visitor information <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </article>)}
      </div>
      <div className={styles.subheading}><p className={styles.kicker}>Continue discovering</p><h2>More historical and sacred sites</h2><p>Explore additional destinations through the official custodians and heritage organisations.</p></div>
      <div className={styles.list}>
        {further.map(site => <article key={site.title}><p className={styles.kicker}>{site.category}</p><h3>{site.title}</h3><p className={styles.location}><MapPin size={15} aria-hidden="true" />{site.area}</p><p>{site.description}</p><a className={styles.source} href={site.source} target="_blank" rel="noopener noreferrer">Official information <ArrowUpRight size={15} aria-hidden="true" /></a></article>)}
      </div>
      <aside className={styles.guidance}><div><h2>Plan a respectful visit</h2><p>Confirm opening times, admission and photography permissions with site custodians before travelling. Sacred spaces may have access and dress requirements.</p></div><div className={styles.links}><a href="https://tourbuganda.org/" target="_blank" rel="noopener noreferrer">Buganda Heritage and Tourism Board <ArrowUpRight size={16} aria-hidden="true" /></a><a href="https://www.kf.or.ug/kabakas-trail-2/" target="_blank" rel="noopener noreferrer">Kabaka’s Trail <ArrowUpRight size={16} aria-hidden="true" /></a><a href="https://buganda.or.ug/royal-tombs/" target="_blank" rel="noopener noreferrer">Royal tombs of Buganda <ArrowUpRight size={16} aria-hidden="true" /></a></div></aside>
    </div>
  </section>;
}
