"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Pause, Play } from "lucide-react";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { realPhotos } from "../realPhotos";
import type { ChamberPhoto } from "../realPhotos";
import styles from "./membership.module.css";

type Slide = { photo: ChamberPhoto; width: number; height: number; label: string };

const slides: readonly Slide[] = [
  { photo: { ...realPhotos.pewosaEnterprise, position: "center 18%" }, width: 1080, height: 720, label: "CBS PEWOSA enterprise activity" },
  { photo: realPhotos.membershipArtisan, width: 1280, height: 805, label: "Drum craftsmanship in Mpambire" },
  { photo: realPhotos.membershipCoffee, width: 1280, height: 853, label: "Coffee harvesting in Uganda" },
  { photo: realPhotos.membershipTailors, width: 1280, height: 960, label: "Tailors at work in Kampala" },
];

const ROTATION_MS = 7000;

function nextLoadedIndex(container: HTMLDivElement | null, current: number) {
  const images = container?.querySelectorAll<HTMLImageElement>("img");
  if (!images?.length) return current;

  // Skip an unavailable image rather than transitioning into a blank frame.
  for (let offset = 1; offset < slides.length; offset += 1) {
    const next = (current + offset) % slides.length;
    const image = images[next];
    if (image?.complete && image.naturalWidth > 0) return next;
  }

  return current;
}

/** Decorative photos only: the membership heading and application link never move. */
export function ClosingPhotoCarousel() {
  const photoRegion = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!preference.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();

    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);

    const region = photoRegion.current;
    let observer: IntersectionObserver | undefined;
    if (region && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= 0.2)),
        { threshold: [0, 0.2, 1] },
      );
      observer.observe(region);
    } else {
      setInView(true);
    }

    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !motionAllowed || !inView || !pageVisible) return;

    const timer = window.setInterval(() => {
      setActive((current) => nextLoadedIndex(photoRegion.current, current));
    }, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [playing, motionAllowed, inView, pageVisible]);

  function showNext() {
    setPlaying(false);
    setActive((current) => nextLoadedIndex(photoRegion.current, current));
  }

  return (
    <>
      <div ref={photoRegion} className={styles.closingPhoto} aria-hidden="true">
        {slides.map(({ photo, width, height }, index) => (
          <div className={styles.closingSlide} data-active={active === index ? "true" : "false"} key={photo.src}>
            <ResponsivePhoto
              photo={photo}
              width={width}
              height={height}
              sizes="(max-width: 850px) 100vw, 65vw"
              loading="lazy"
            />
          </div>
        ))}
      </div>
      <div className={styles.closingControls} role="group" aria-label="Background photograph controls">
        {motionAllowed && (
          <button type="button" onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause background slideshow" : "Play background slideshow"}
            title={playing ? "Pause background slideshow" : "Play background slideshow"}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
        )}
        <button type="button" onClick={showNext} aria-label="Next background photo" title="Next background photo">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        <details className={styles.creditDetails} onToggle={(event) => { if (event.currentTarget.open) setPlaying(false); }}>
          <summary>Photo credits <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className={styles.creditPanel}>
            <strong>Background photographs</strong>
            <ul>
              {slides.map(({ photo, label }) => (
                <li key={photo.src}>
                  {photo.credit ? (
                    <><a href={photo.credit.source} target="_blank" rel="noopener noreferrer">{label}</a> — {photo.credit.author}, <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.credit.license}</a></>
                  ) : (
                    <>{label} — client-supplied photograph</>
                  )}
                </li>
              ))}
            </ul>
            <p>Photographs are resized and cropped for display.</p>
          </div>
        </details>
      </div>
    </>
  );
}
