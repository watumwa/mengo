"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./kingdom-showcase.module.css";

const palacePhoto = {
  src: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Kabaka%27s_Palace.jpg",
  fallback: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Kabaka%27s_Palace.jpg/1280px-Kabaka%27s_Palace.jpg",
  source: "https://commons.wikimedia.org/wiki/File:Kabaka%27s_Palace.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export function KingdomHeritageHero() {
  return <section className={styles.hero} aria-labelledby="kingdom-title">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={palacePhoto.src}
      alt="Aerial view of Twekobe Palace, its gardens and Kampala beyond"
      width={1920} height={1080} loading="eager" fetchPriority="high"
      className={styles.heroPhoto}
      style={{objectPosition:"center 50%"}}
      onError={({ currentTarget }) => {
        if (currentTarget.getAttribute("src") !== palacePhoto.fallback) {
          currentTarget.src = palacePhoto.fallback;
        }
      }}
    />
    <div className={styles.heroShade} aria-hidden="true" />
    <div className={styles.shell}><div className={styles.heroBody}>
      <p className={styles.kicker}>THE KINGDOM OF BUGANDA</p>
      <h1 id="kingdom-title">The Kingdom<br /><em>of Buganda</em></h1>
      <p className={styles.heroText}>Explore Buganda through its history, traditional leadership, culture and the people who sustain its communities.</p>
      <div className={styles.heroActions}>
        <Link href="/kingdom/history" className={styles.primaryAction}>Discover Our Heritage <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/kingdom/leadership" className={styles.secondaryAction}>Kingdom Leadership <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div></div>
    <div className={styles.carouselBottom} style={{justifyContent:"flex-end"}}>
      <div className={styles.carouselCaption}>
        <strong>Lubiri — the Kabaka’s Palace</strong>
        <small><a href={palacePhoto.source} target="_blank" rel="noopener noreferrer">Dixon099</a> · <a href={palacePhoto.licenseUrl} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></small>
      </div>
    </div>
  </section>;
}
