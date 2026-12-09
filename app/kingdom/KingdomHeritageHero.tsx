"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { realPhotos } from "../realPhotos";
import styles from "./kingdom-showcase.module.css";

const slides = [
  { src: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Mengo_Palace.jpg", title: "Lubiri — the Kabaka’s Palace", alt: "Frontal view of Lubiri Palace framed by trees under a clear blue sky", author: "Rajah Siwale", source: "https://commons.wikimedia.org/wiki/File:Mengo_Palace.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", position: "center 63%" },
  { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Royal_Kasubi_tombs_in_Kampala.jpg/1280px-Royal_Kasubi_tombs_in_Kampala.jpg", title: "Amasiro g’e Kasubi — Kasubi Royal Tombs", alt: "The reconstructed thatched royal tombs at Kasubi", author: "Samson Ssemakadde", source: "https://commons.wikimedia.org/wiki/File:Royal_Kasubi_tombs_in_Kampala.jpg", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", position: "center 50%" },
  { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Wamala%27s_tombs.jpg/1280px-Wamala%27s_tombs.jpg", title: "Amasiro g’e Wamala — Wamala Royal Tombs", alt: "Traditional thatched royal tomb at Wamala surrounded by green grounds", author: "Kateregga1", source: "https://commons.wikimedia.org/wiki/File:Wamala%27s_tombs.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", position: "center 46%" },
  { src: realPhotos.bulange.src, title: "Bulange — the Kingdom’s administrative headquarters", alt: "Bulange in Mengo", author: "Alvinategyeka", source: "https://commons.wikimedia.org/wiki/File:Bulange_Mengo.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", position: "center 50%" },
];

export function KingdomHeritageHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState<number[]>([]);
  const [loaded, setLoaded] = useState<number[]>([]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const available = slides.map((_, i) => i).filter(i => !failed.includes(i));
  const visible = available.includes(active) ? active : available[0] ?? -1;
  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || available.length < 2 || !loaded.includes(visible)) return;
    const timer = window.setTimeout(() => {
      const next = available[(available.indexOf(visible) + 1) % available.length];
      if (loaded.includes(next)) setActive(next);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [paused, hovered, focused, reducedMotion, visible, failed, loaded, available.length]);
  const move = (direction: number) => {
    if (!available.length) return;
    setPaused(true);
    setActive(available[(available.indexOf(visible) + direction + available.length) % available.length]);
  };
  const slide = visible >= 0 ? slides[visible] : null;
  return <section className={styles.hero} aria-labelledby="kingdom-title" aria-roledescription="carousel"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <img src={realPhotos.kabakaPalaceHero.src} alt="" className={styles.heroPhoto} style={{objectPosition:"center"}} aria-hidden="true" />
    {slides.map((item, index) => <img key={item.src} src={item.src} alt={index === visible ? item.alt : ""} aria-hidden={index !== visible}
      width={1600} height={900} loading="eager" fetchPriority={index === 0 ? "high" : "low"}
      className={`${styles.heroPhoto} ${styles.carouselPhoto} ${index === visible && loaded.includes(index) ? styles.carouselActive : ""}`}
      style={{objectPosition:item.position}}
      onLoad={() => setLoaded(old => old.includes(index) ? old : [...old,index])}
      onError={() => setFailed(old => old.includes(index) ? old : [...old,index])} />)}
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
    <div className={styles.carouselBottom}>
      {available.length > 1 && <div className={styles.carouselControls} aria-label="Heritage photographs">
        <button type="button" onClick={() => move(-1)} aria-label="Previous photograph"><ChevronLeft size={19} /></button>
        {slides.map((item,index) => !failed.includes(index) && <button type="button" key={item.title} className={styles.slideDot} aria-label={item.title} aria-pressed={visible === index} onClick={() => {setPaused(true);setActive(index);}} />)}
        <button type="button" onClick={() => move(1)} aria-label="Next photograph"><ChevronRight size={19} /></button>
        {!reducedMotion && <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
      </div>}
      <div className={styles.carouselCaption} aria-live="off">
        <strong>{slide && loaded.includes(visible) ? slide.title : "Lubiri — the Kabaka’s Palace"}</strong>
        {slide && loaded.includes(visible) && <small><a href={slide.source} target="_blank" rel="noopener noreferrer">{slide.author}</a> · <a href={slide.licenseUrl} target="_blank" rel="noopener noreferrer">{slide.license}</a></small>}
      </div>
    </div>
  </section>;
}
