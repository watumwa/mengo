import type { ChamberPhoto } from "./realPhotos";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { PhotoCredit } from "./PhotoCredit";
import styles from "./photo-page-hero.module.css";

export function PhotoPageHero({ eyebrow, title, description, photo }: {
  eyebrow: string; title: string; description: string; photo: ChamberPhoto;
}) {
  return <header className={styles.hero}>
    <div className={`bp-shell ${styles.inner}`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <div className={styles.rule} aria-hidden="true" />
        <p className={styles.description}>{description}</p>
      </div>
      <figure className={styles.figure}>
        <ResponsivePhoto photo={photo} width={1280} height={850}
          loading="eager" fetchPriority="high" sizes="(max-width:760px) 100vw, 50vw"
          className={styles.image} />
        <figcaption>{photo.alt}<PhotoCredit photo={photo} /></figcaption>
      </figure>
    </div>
  </header>;
}
