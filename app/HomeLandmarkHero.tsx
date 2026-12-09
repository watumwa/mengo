"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Info, Landmark, X } from "lucide-react";
import styles from "./home-landmark.module.css";

export function HomeLandmarkHero({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  function close() { setHovered(false); setPinned(false); }

  return (
    <section className="mc-nema-hero" aria-labelledby="home-title"
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1100px) and (hover: hover)").matches) setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          close();
          if (event.currentTarget.contains(document.activeElement) && document.activeElement?.closest("#bulange-history")) {
            document.getElementById("bulange-history-toggle")?.focus();
          }
        }
      }}>
      {children}
      <aside className={styles.info} aria-label="About the Bulange photograph">
        {open && <div id="bulange-history" className={styles.panel}>
          <div className={styles.header}>
            <Landmark size={24} strokeWidth={1.5} aria-hidden="true" />
            <span>Buganda heritage</span>
            <button type="button" className={styles.close} aria-label="Close Bulange history" onClick={() => {close(); document.getElementById("bulange-history-toggle")?.focus();}}><X size={18} aria-hidden="true" /></button>
          </div>
          <h3>Bulange, Mengo</h3>
          <p className={styles.date}>Completed in 1958</p>
          <p>Built during the reign of Ssekabaka Edward Muteesa II, Bulange is the administrative headquarters of the Kingdom of Buganda and home to the Lukiiko, its traditional parliament. The Royal Mile (Kabakaanjagala) connects it to Lubiri, the royal palace.</p>
          <Link className={styles.more} href="/kingdom/history">Discover Buganda’s history <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <a className={styles.source} href="https://buganda.or.ug/the-great-lukiiko/" target="_blank" rel="noopener noreferrer">The Great Lukiiko · Buganda Kingdom</a>
        </div>}
        <button type="button" id="bulange-history-toggle" className={styles.toggle} aria-expanded={open} aria-controls={open ? "bulange-history" : undefined} onClick={() => open ? close() : setPinned(true)}>
          <Info size={18} strokeWidth={1.7} aria-hidden="true" />
          <span>About Bulange</span>
        </button>
      </aside>
    </section>
  );
}
