"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { PhotoCredit } from "../PhotoCredit";
import type { ChamberPhoto } from "../realPhotos";
import styles from "./investment-photo-carousel.module.css";

export type InvestmentSlide = { photo: ChamberPhoto; caption: string };

const ROTATION_MS = 5500;

export function InvestmentPhotoCarousel({ label, slides }: { label: string; slides: readonly InvestmentSlide[] }) {
  const region = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    let observer: IntersectionObserver | undefined;
    if (region.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        setInView(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.25));
      }, { threshold: [0, 0.25, 1] });
      observer.observe(region.current);
    } else {
      setInView(true);
    }
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const rotating = playing && motionAllowed && inView && pageVisible && !hovered && !focused && slides.length > 1;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      // Wait for a decoded/loaded photograph rather than fading to a blank frame.
      const images = region.current?.querySelectorAll<HTMLImageElement>("[data-investment-slide] img");
      setActive((current) => {
        for (let step = 1; step < slides.length; step++) {
          const candidate = (current + step) % slides.length;
          if (images?.[candidate]?.complete && images[candidate].naturalWidth > 0) return candidate;
        }
        return current;
      });
    }, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [rotating, slides.length]);

  function choose(index: number) {
    setPlaying(false);
    setActive((index + slides.length) % slides.length);
  }

  return (
    <figure
      ref={region}
      className={`mcd-visual ${styles.carousel}`}
      aria-label={`${label} photographs`}
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className={styles.frame}>
        {slides.map(({ photo }, index) => (
          <div
            key={photo.src}
            data-investment-slide={index}
            data-active={index === active}
            className={styles.slide}
            aria-hidden={index !== active}
          >
            <ResponsivePhoto
              photo={photo}
              width={960}
              height={600}
              loading={index === active || inView ? "eager" : "lazy"}
              sizes="(max-width: 650px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
          </div>
        ))}
        <div className={styles.controls} role="group" aria-label={`${label} slideshow controls`}>
          <div className={styles.dots} role="group" aria-label="Choose photograph">
            {slides.map(({ photo }, index) => (
              <button
                type="button"
                key={photo.src}
                aria-label={`Show photograph ${index + 1} of ${slides.length}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => choose(index)}
              ><span /></button>
            ))}
          </div>
          <div className={styles.actions}>
            <button type="button" onClick={() => choose(active - 1)} aria-label="Previous photograph" title="Previous photograph">
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            {motionAllowed && <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              title={playing ? "Pause slideshow" : "Play slideshow"}
            >{playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}</button>}
            <button type="button" onClick={() => choose(active + 1)} aria-label="Next photograph" title="Next photograph">
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <figcaption className={styles.caption} aria-live={rotating ? "off" : "polite"} aria-atomic="true">
        {slides.map(({ photo, caption }, index) => (
          <div key={photo.src} className={styles.captionSlide} data-active={index === active} aria-hidden={index !== active} inert={index !== active}>
            {caption}<PhotoCredit photo={photo} />
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
