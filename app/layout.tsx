import type { Metadata } from "next";
import "./globals.css";
import "./phase2.css";
import "./design-upgrade.css";
import "./experience.css";
import "./member-login.css";
import "./buganda-theme.css";
import "./mobile-navigation.css";
import "./mengo-editorial.css";
import "./design-tokens.css";
import "./portal-preview.css";
import "./editorial-pages.css";
import "./workspace-preview.css";
import "./ecosystem.css";
import "./directory-premium.css";
import "./mega-navigation.css";
import "./membership-wizard.css";
import "./strategy-hub.css";
import "./concept-pages.css";
import "./learning-experiences.css";
import "./home-shortcuts.css";
import "./workflow-preview.css";
import "./commerce-redesign.css";
import "./interactive-commerce.css";
import "./premium-experience.css";
import "./home-redesign.css";
import "./blueprint.css";
import "./blueprint-home.css";
import "./blueprint-home-override.css";
import "./blueprint-editorial.css";
import "./blueprint-legacy.css";
import "./business-directory-modern.css";
import "./client-photo-stories.css";
import "./chamber-design-system.css";
import "./phase3-refinement.css";
import "./phase4-editorial-layouts.css";
import "./phase5-motion.css";
import "./featured-news.css";
import "./content-hub.css";
import "./premium-refinement.css";
import "./art-direction.css";
import "./official-brand.css";
import "./commerce-discovery.css";
import { ChamberScrollMotion } from "./ChamberScrollMotion";
import { BrandColorFilter } from "./BrandColorFilter";
export const metadata: Metadata = {
  title: "Mengo Chamber of Commerce | Connecting Commerce. Building Prosperity.",
  description: "Connecting commercial centres, traders, enterprises and market opportunities in Buganda and beyond.",
  icons: {
    icon: [{ url: "/images/mengo-chamber-icon.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/images/mengo-chamber-icon.png",
    apple: [{ url: "/images/mengo-chamber-icon.png", type: "image/png", sizes: "192x192" }],
  },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><BrandColorFilter />{children}<ChamberScrollMotion /></body></html>; }
