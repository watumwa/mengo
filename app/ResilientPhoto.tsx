"use client";

import { useState } from "react";
import type { ImgHTMLAttributes } from "react";

export function ResilientPhoto({ sources, alt, ...props }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & { sources: string[]; alt: string }) {
  const [attempt, setAttempt] = useState(0);
  const source = sources[attempt];
  if (!source) return <div role="img" aria-label={alt + " — photograph temporarily unavailable"} style={{ width: "100%", aspectRatio: "3 / 2", display: "grid", placeItems: "center", background: "#faf8f3", color: "#465b70", fontSize: "13px", padding: "16px", textAlign: "center" }}>{alt}<br/>Photograph temporarily unavailable</div>;
  return <img {...props} key={source} src={source} alt={alt} onError={() => setAttempt(i => i + 1)} />;
}
