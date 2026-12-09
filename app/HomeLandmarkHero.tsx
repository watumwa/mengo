"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Landmark, X } from "lucide-react";
import styles from "./home-landmark.module.css";

export function HomeLandmarkHero({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  function close() { setHovered(false); setPinned(false); }

  return (
    <section className={`mc-nema-hero ${styles.hero}`} aria-labelledby="home-title" tabIndex={0}
      onClick={event => {
        if ((event.target as HTMLElement).closest("a, button, aside")) return;
        if (!window.matchMedia("(min-width: 1100px) and (hover: hover)").matches) setPinned(value => !value);
      }}
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px) and (hover: hover)").matches) setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={event => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          if (open) close(); else setPinned(true);
        }
        if (event.key === "Escape" && open) {
          close();
          if (event.currentTarget.contains(document.activeElement) && document.activeElement?.closest("#bulange-history")) {
            event.currentTarget.focus();
          }
        }
      }}>
      {children}
      {open && <aside className={styles.info} aria-label="About the Bulange photograph">
        <div id="bulange-history" className={styles.panel}>
          <div className={styles.header}>
            <Landmark size={24} strokeWidth={1.5} aria-hidden="true" />
            <span>Buganda heritage</span>
            <button type="button" className={styles.close} aria-label="Close Bulange history" onClick={event => { const hero = event.currentTarget.closest("section"); close(); hero?.focus(); }}><X size={18} aria-hidden="true" /></button>
          </div>
          <h3>Bulange, Mengo</h3>
          <p className={styles.date}>Completed in 1958</p>
          <p>Built during the reign of Ssekabaka Edward Muteesa II, Bulange is the administrative headquarters of the Kingdom of Buganda and home to the Lukiiko, its traditional parliament. The Royal Mile (Kabakaanjagala) connects it to Lubiri, the royal palace.</p>
          <Link className={styles.more} href="/kingdom/history">Discover Buganda’s history <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <a className={styles.source} href="https://buganda.or.ug/the-great-lukiiko/" target="_blank" rel="noopener noreferrer">The Great Lukiiko · Buganda Kingdom</a>
        </div>
      </aside>}
    </section>
  );
}
