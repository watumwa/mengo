"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { socialProfiles } from "./social-links";

type NavigationItem = {
  label: string;
  href: string;
  items?: Array<{ label: string; href: string; description: string }>;
};

const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Kingdom", href: "/kingdom", items: [
    { label: "Kingdom overview", href: "/kingdom", description: "Heritage, institutions and economic identity" },
    { label: "History & Heritage", href: "/kingdom/history", description: "Context, eras and cultural continuity" },
    { label: "Kingdom Leadership", href: "/kingdom/leadership", description: "Roles and official reference links" },
    { label: "Masaza & Gombolola", href: "/kingdom/masaza", description: "Traditional county explorer" },
    { label: "Kingdom Institutions", href: "/kingdom/institutions", description: "Schools, universities, agencies and organisations" },
    { label: "Culture & Tourism", href: "/kingdom/culture-tourism", description: "Places, heritage and visitor context" },
  ] },
  { label: "Chamber", href: "/about", items: [
    { label: "Our Story & Mandate", href: "/about", description: "MCCL's role and institutional purpose" },
    { label: "Leadership & Governance", href: "/about/leadership", description: "Leadership and institutional roles" },
    { label: "Our Strategy", href: "/strategy", description: "Vision, priorities and business impact" },
    { label: "Membership", href: "/membership", description: "Who can join and how to participate" },
    { label: "Services", href: "/services", description: "Business support and strategic priorities" },
  ] },
  { label: "Economy", href: "/economy", items: [
    { label: "Economic Sectors", href: "/economy/sectors", description: "Sectors, institutions and context" },
    { label: "Discover Businesses", href: "/businesses/discover", description: "Find enterprises by traditional county and sector" },
    { label: "Chamber Directory", href: "/businesses", description: "Chamber-approved business listings" },
    { label: "SACCOs & Cooperatives", href: "/cooperatives", description: "Cooperative enterprise discovery" },
    { label: "Kabaka’s Markets & Centres", href: "/commercial-centres", description: "Royal markets and commercial trading destinations" },
    { label: "Economic Map", href: "/economic-map", description: "Regional business geography" },
    { label: "Business by County", href: "/centres", description: "Explore all 18 Masaza and regional business links" },
  ] },
  { label: "Invest", href: "/invest", items: [
    { label: "Kingdom Investment Portfolio", href: "/invest", description: "Published BICUL opportunities and investment locations" },
    { label: "Trade Opportunities", href: "/opportunities", description: "Trade and partnership information" },
    { label: "Investor Enquiries", href: "/contact?subject=investment", description: "Start an investment conversation" },
  ] },
  { label: "Updates", href: "/insights", items: [
    { label: "Latest News", href: "/insights", description: "Business stories and updates" },
    { label: "Events Calendar", href: "/events-calendar", description: "Forums, workshops and networking" },
    { label: "Publications & Reports", href: "/publications", description: "Research and strategic information" },
  ] },
  { label: "Contact", href: "/contact" },
];

function Brand({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link href="/" className={`bp-brand bp-brand--official${compact ? " bp-brand-compact" : ""}`} onClick={onClick} aria-label="Mengo Chamber of Commerce Limited home">
      <span className="bp-brand-lockup">
        <Image
          src="/images/mengo-chamber-logo.webp"
          alt="Mengo Chamber of Commerce — Twezimbe | Uplifting Livelihoods"
          width={635}
          height={211}
          unoptimized
          priority={compact}
        />
        <span className="bp-brand-tagline" aria-hidden="true">
          <span>Twezimbe</span><span className="bp-brand-tagline-divider">|</span><span>Uplifting Livelihoods</span>
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) => { const route = href.split(/[?#]/)[0]; return pathname === route || (route !== "/" && pathname.startsWith(route + "/")); };
  const activeSection = (entry: NavigationItem) => isCurrent(entry.href) || Boolean(entry.items?.some(item => isCurrent(item.href)));
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroups, setMobileGroups] = useState<string[]>([]);
  const menuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearMenuTimer = () => {
    if (menuTimer.current) {
      clearTimeout(menuTimer.current);
      menuTimer.current = null;
    }
  };
  const openMenuSoon = (label: string, delay = 140) => {
    clearMenuTimer();
    menuTimer.current = setTimeout(() => {
      setOpenMenu(label);
      menuTimer.current = null;
    }, delay);
  };
  const closeMenuSoon = (delay = 500) => {
    clearMenuTimer();
    menuTimer.current = setTimeout(() => {
      setOpenMenu(null);
      menuTimer.current = null;
    }, delay);
  };
  const close = () => { clearMenuTimer(); setOpenMenu(null); setMobileOpen(false); };
  const toggleMobileGroup = (label: string) => setMobileGroups((groups) => groups.includes(label) ? groups.filter((group) => group !== label) : [...groups, label]);

  useEffect(() => () => {
    if (menuTimer.current) clearTimeout(menuTimer.current);
  }, []);

  return <header className="bp-header" onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
    <a className="bp-skip-link" href="#main-content">Skip to content</a>
    <div className="bp-utility-bar"><div className="bp-shell bp-utility-content"><p>Obwakabaka bwa Buganda <span className="bp-utility-separator" aria-hidden="true">•</span> <span className="bp-utility-translation">Kingdom of Buganda</span></p><Link className="bp-utility-contact" href="/contact">Contact the Chamber</Link></div></div>
    <div className="bp-nav-wrap"><div className="bp-shell bp-nav"><Brand onClick={close} compact/><nav className="bp-desktop-nav" aria-label="Primary navigation">{navigation.map((entry) => entry.items ? <div className="bp-nav-group" key={entry.label} onMouseEnter={() => openMenuSoon(entry.label)} onMouseLeave={() => closeMenuSoon()} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenuSoon(200); }}><button type="button" className="bp-nav-trigger" aria-current={activeSection(entry) ? "location" : undefined} onClick={() => { clearMenuTimer(); setOpenMenu(openMenu === entry.label ? null : entry.label); }} aria-expanded={openMenu === entry.label}>{entry.label} <ChevronDown size={14} aria-hidden="true"/></button><div className={openMenu === entry.label ? "bp-mega-menu is-open" : "bp-mega-menu"}><Link href={entry.href} className="bp-mega-intro" onClick={close}><span>Explore</span><strong>{entry.label}</strong><small>Start with the overview <ArrowRight size={14}/></small></Link><div className="bp-mega-links">{entry.items.map((item) => <Link href={item.href} key={item.href} aria-current={pathname === item.href.split(/[?#]/)[0] ? "page" : undefined} onClick={close}><strong>{item.label}</strong><small>{item.description}</small></Link>)}</div></div></div> : <Link href={entry.href} className="bp-nav-link" aria-current={isCurrent(entry.href) ? "page" : undefined} key={entry.label} onClick={close}>{entry.label}</Link>)}</nav><div className="bp-nav-actions"><Link className="bp-search-button" href="/search" aria-label="Search the website"><Search size={19}/></Link><Link className="bp-join-button" href="/membership">Join the Chamber <ArrowRight size={15}/></Link><button type="button" className="bp-menu-button" onClick={() => { clearMenuTimer(); setMobileOpen(!mobileOpen); setOpenMenu(null); }} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button></div></div><nav className={mobileOpen ? "bp-mobile-nav is-open" : "bp-mobile-nav"} aria-label="Mobile navigation"><div className="bp-shell">{navigation.map((entry) => entry.items ? <div className="bp-mobile-group" key={entry.label}><div><Link href={entry.href} aria-current={activeSection(entry) ? "location" : undefined} onClick={close}>{entry.label}</Link><button type="button" onClick={() => toggleMobileGroup(entry.label)} aria-label={`Show ${entry.label} pages`} aria-expanded={mobileGroups.includes(entry.label)}><ChevronDown size={18}/></button></div><div className={mobileGroups.includes(entry.label) ? "bp-mobile-subnav is-open" : "bp-mobile-subnav"}>{entry.items.map((item) => <Link href={item.href} key={item.href} aria-current={pathname === item.href.split(/[?#]/)[0] ? "page" : undefined} onClick={close}><ChevronRight size={14}/>{item.label}</Link>)}</div></div> : <Link className="bp-mobile-direct" href={entry.href} key={entry.label} aria-current={isCurrent(entry.href) ? "page" : undefined} onClick={close}>{entry.label}</Link>)}<Link href="/membership" className="bp-mobile-join" onClick={close}>Join the Chamber <ArrowRight size={16}/></Link></div></nav></div>
  </header>;
}

const footerColumns = [
  { title: "Discover", links: [["Our Kingdom", "/kingdom"], ["Buganda Economy", "/economy"], ["Investment & Opportunities", "/invest"], ["News & Events", "/insights"], ["Economic Map", "/economic-map"]] },
  { title: "The Chamber", links: [["Our Story & Mandate", "/about"], ["Membership", "/membership"], ["Services", "/services"], ["Our Strategy", "/strategy"], ["Contact", "/contact"]] },
  { title: "Resources", links: [["Publications", "/publications"], ["Discover Businesses", "/businesses/discover"], ["Business by County", "/centres"], ["Kabaka’s Markets", "/commercial-centres"], ["Accessibility", "/accessibility"], ["Privacy", "/privacy"]] },
];

function FooterSocialLinks() {
  const hasActiveProfiles = socialProfiles.some(({ href }) => href !== null);
  const hasPendingProfiles = socialProfiles.some(({ href }) => href === null);

  return (
    <section className="bp-footer-social-section" aria-label="Social media">
      <h2>Social media</h2>
      <div className="bp-footer-social-icons">
        {socialProfiles.map((profile) =>
          profile.href ? (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bp-footer-social-icon"
              aria-label={`Mengo Chamber of Commerce on ${profile.label} (opens in a new tab)`}
              title={profile.label}
            >
              <Image src={profile.icon} alt="" width={22} height={22} unoptimized />
            </a>
          ) : (
            <span key={profile.label} className="bp-footer-social-icon" title={`${profile.label} — profile link coming soon`}>
              <Image src={profile.icon} alt={`${profile.label} — profile link coming soon`} width={22} height={22} unoptimized />
            </span>
          )
        )}
      </div>
      {hasPendingProfiles && (
        <p className="bp-footer-social-note">
          {hasActiveProfiles ? "More profile links coming soon." : "Profile links coming soon."}
        </p>
      )}
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bp-footer">
      <div className="bp-shell">
        <div className="bp-footer-grid">
          <div className="bp-footer-brand">
            <Brand />
            <p>Mengo Chamber of Commerce Limited is a business-facing institution that helps showcase, connect and enable enterprise participation across Buganda.</p>
            <Link href="/contact" className="bp-footer-contact">Contact information <ArrowRight size={15} /></Link>
            <FooterSocialLinks />
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              {column.links.map(([label, href]) => (
                <Link href={href} key={href}>{label}</Link>
              ))}
            </div>
          ))}
          <div className="bp-footer-note">
            <h2>Stay informed</h2>
            <p>Explore the Chamber's business themes, event information and publications.</p>
            <Link href="/insights">Explore news and insights <ArrowRight size={15} /></Link>
          </div>
        </div>
        <div className="bp-footer-bottom">
          <span>© 2026 Mengo Chamber of Commerce Limited. All rights reserved.</span>
          <Link href="/terms">Terms of use</Link>
        </div>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) { return <><Header/><div id="main-content">{children}</div><Footer/></>; }

export function PageHero({ title, description, eyebrow = "Mengo Chamber of Commerce Limited", backgroundImage, backgroundPosition = "right center" }: { title: string; description: string; eyebrow?: string; backgroundImage?: string; backgroundPosition?: string }) {
  const style = backgroundImage ? {
    "--bp-page-hero-image": `url(${backgroundImage})`,
    "--bp-page-hero-position": backgroundPosition,
  } as CSSProperties : undefined;

  return <section className={backgroundImage ? "bp-page-hero bp-page-hero--image" : "bp-page-hero"} style={style}><div className="bp-shell"><p className="bp-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div></section>;
}
