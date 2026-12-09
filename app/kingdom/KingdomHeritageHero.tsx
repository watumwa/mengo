"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { realPhotos } from "../realPhotos";
import styles from "./kingdom-showcase.module.css";

const shareAlike = "https://creativecommons.org/licenses/by-sa/4.0/";
const slides = [
  {
    label: "Lubiri", title: "Lubiri — the Kabaka’s Palace", alt: "Aerial view of Twekobe Palace, its gardens and Kampala beyond",
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Kabaka%27s_Palace.jpg",
    fallback: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Kabaka%27s_Palace.jpg/1280px-Kabaka%27s_Palace.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Kabaka%27s_Palace.jpg", author: "Dixon099", license: "CC BY-SA 4.0", licenseUrl: shareAlike, position: "center 50%"
  },
  {
    label: "Kasubi Tombs", title: "Amasiro g’e Kasubi — Kasubi Royal Tombs", alt: "The reconstructed thatched royal tombs at Kasubi, photographed in October 2024",
    src: "https://upload.wikimedia.org/wikipedia/commons/3/34/Royal_Kasubi_tombs_in_Kampala.jpg",
    fallback: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Royal_Kasubi_tombs_in_Kampala.jpg?width=1280",
    source: "https://commons.wikimedia.org/wiki/File:Royal_Kasubi_tombs_in_Kampala.jpg", author: "Samson Ssemakadde", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", position: "center 50%"
  },
  {
    label: "Wamala Tombs", title: "Amasiro g’e Wamala — Wamala Royal Tombs", alt: "The thatched royal tomb at Wamala with its green grounds",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Wamala%27s_tombs.jpg/3840px-Wamala%27s_tombs.jpg",
    fallback: "https://upload.wikimedia.org/wikipedia/commons/3/31/Wamala%27s_tombs.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Wamala%27s_tombs.jpg", author: "Kateregga1", license: "CC BY-SA 4.0", licenseUrl: shareAlike, position: "center 43%"
  },
  {
    label: "Bulange", title: "Bulange — the Kingdom’s administrative headquarters", alt: "Bulange in Mengo",
    src: realPhotos.bulange.src, fallback: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Bulange_Mengo.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Bulange_Mengo.jpg", author: "Alvinategyeka", license: "CC BY-SA 4.0", licenseUrl: shareAlike, position: "center 45%"
  },
];

export function KingdomHeritageHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [controlsHovered, setControlsHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [attempts, setAttempts] = useState<number[]>(slides.map(() => 0));
  const [loaded, setLoaded] = useState<number[]>([]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const ready = slides.map((_, i) => i).filter(i => attempts[i] < 2 && loaded.includes(i));
  const visible = ready.includes(active) ? active : ready[0] ?? -1;
  const readyKey = ready.join(",");
  useEffect(() => {
    if (paused || controlsHovered || focused || reducedMotion || ready.length < 2) return;
    const timer = window.setTimeout(() => {
      setActive(ready[(ready.indexOf(visible) + 1) % ready.length]);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [paused, controlsHovered, focused, reducedMotion, visible, readyKey]);
  const move = (direction: number) => {
    if (ready.length < 2) return;
    setPaused(true);
    setActive(ready[(ready.indexOf(visible) + direction + ready.length) % ready.length]);
  };
  const slide = visible >= 0 ? slides[visible] : null;
  return <section className={styles.hero} aria-labelledby="kingdom-title" aria-roledescription="carousel">
    <img src={realPhotos.kabakaPalaceHero.src} alt="" className={styles.heroPhoto} style={{objectPosition:"center 45%"}} aria-hidden="true" />
    {slides.map((item, index) => attempts[index] < 2 && <img
      key={item.label + attempts[index]}
      src={attempts[index] === 0 ? item.src : item.fallback}
      alt={index === visible ? item.alt : ""} aria-hidden={index !== visible}
      width={1920} height={1080} loading="eager" fetchPriority={index < 2 ? "high" : "auto"}
      className={`${styles.heroPhoto} ${styles.carouselPhoto} ${index === visible ? styles.carouselActive : ""}`}
      style={{objectPosition:item.position}}
      onLoad={() => setLoaded(old => old.includes(index) ? old : [...old,index])}
      onError={() => {setLoaded(old => old.filter(i => i !== index));setAttempts(old => old.map((value,i) => i === index ? Math.min(2,value+1) : value));}} />)}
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
      <div className={styles.carouselControls} aria-label="Heritage photographs"
        onMouseEnter={() => setControlsHovered(true)} onMouseLeave={() => setControlsHovered(false)}
        onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
        <button type="button" onClick={() => move(-1)} disabled={ready.length < 2} aria-label="Previous photograph"><ChevronLeft size={18} /></button>
        {slides.map((item,index) => <button type="button" key={item.title} className={styles.slideLabel} aria-label={item.title} aria-pressed={visible === index} disabled={attempts[index] >= 2 || !loaded.includes(index)} onClick={() => {setPaused(true);setActive(index);}}>{item.label}</button>)}
        <button type="button" onClick={() => move(1)} disabled={ready.length < 2} aria-label="Next photograph"><ChevronRight size={18} /></button>
        {!reducedMotion && <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
      </div>
      <div className={styles.carouselCaption} aria-live="off">
        <strong>{slide?.title ?? "Lubiri — the Kabaka’s Palace"}</strong>
        {slide && <small><a href={slide.source} target="_blank" rel="noopener noreferrer">{slide.author}</a> · <a href={slide.licenseUrl} target="_blank" rel="noopener noreferrer">{slide.license}</a></small>}
      </div>
    </div>
  </section>;
}
