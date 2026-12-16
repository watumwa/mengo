import { Breadcrumb } from "./Breadcrumb";
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { PageHero, Shell } from "./components";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { PhotoPageHero } from "./PhotoPageHero";
import { PhotoCredit } from "./PhotoCredit";
import type { ChamberPhoto } from "./realPhotos";

type ContentCard = { title: string; text: string; href?: string; label?: string; photo?: ChamberPhoto };
type ContentSection = { eyebrow: string; title: string; text: string; cards?: ContentCard[] };
type EditorialPresentation = "classic" | "split" | "feature" | "journal";
export type BlueprintPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  heroImage?: ChamberPhoto;
  leadPhoto?: ChamberPhoto;
  image?: ChamberPhoto;
  feature?: ReactNode;
  featurePlacement?: "before-content" | "after-intro";
  presentation?: EditorialPresentation;
  kingdomTheme?: "culture" | "leadership" | "institutions" | "development" | "counties";
  imageCaption?: string;
  gallery?: Array<{ photo: ChamberPhoto; label: string }>;
  source?: { label: string; href: string };
  sections: ContentSection[];
  action?: { label: string; href: string; photo?: ChamberPhoto };
};

export function BlueprintPage({ eyebrow, title, description, heroImage, leadPhoto, image, feature, featurePlacement = "before-content", presentation = "classic", kingdomTheme, imageCaption, gallery, source, sections, action }: BlueprintPageProps) {
  const splitIntro = presentation === "split" && Boolean(image) && sections.length > 0;
  return <Shell>
    <main className={`bp-editorial-page bp-editorial--${presentation}${kingdomTheme ? ` bp-kingdom-${kingdomTheme}` : ""}`}>
      {kingdomTheme && <Breadcrumb className="bp-kingdom-breadcrumb bp-shell" items={[{ label: "Kingdom", href: "/kingdom" }, { label: eyebrow }]} />}
      {leadPhoto ? <PhotoPageHero eyebrow={eyebrow} title={title} description={description} photo={leadPhoto} /> : <PageHero eyebrow={eyebrow} title={title} description={description} backgroundImage={heroImage?.src} backgroundPosition={heroImage?.position} />}
      {featurePlacement === "before-content" && feature}
      {!splitIntro && (image || source) && <section className="bp-editorial-media"><div className="bp-shell">
        {image && <figure className="bp-editorial-media-card">
          <ResponsivePhoto photo={image} width={1200} height={630} sizes="(max-width:800px) 100vw, 1100px" />
          <div className="bp-editorial-media-meta">
            <figcaption>{imageCaption ?? image.alt}<PhotoCredit photo={image} /></figcaption>
            {source && <a href={source.href} target="_blank" rel="noopener noreferrer" className="bp-source-link">{source.label} <ExternalLink size={14} aria-hidden="true" /></a>}
          </div>
        </figure>}
        {!image && source && <a href={source.href} target="_blank" rel="noopener noreferrer" className="bp-source-link">{source.label} <ExternalLink size={14} aria-hidden="true" /></a>}
      </div></section>}
      <div className="bp-editorial-sections">{sections.map((section, index) =>
        <Fragment key={section.title}><section className={index % 2 ? "bp-editorial-section bp-editorial-section-soft" : "bp-editorial-section"} key={section.title}>
          <div className="bp-shell">
            {splitIntro && index === 0 ? <div className="bp-editorial-intro-split">
              <div className="bp-editorial-intro-split-copy">
                <p className="bp-eyebrow">{section.eyebrow}</p>
                <h2>{section.title}</h2>
                <p className="bp-editorial-lead">{section.text}</p>
              </div>
              <div className="bp-editorial-intro-split-media">
                {image && <figure className="bp-editorial-media-card">
                  <ResponsivePhoto photo={image} width={1200} height={630} sizes="(max-width:760px) 100vw, 50vw" />
                  <div className="bp-editorial-media-meta">
                    <figcaption>{imageCaption ?? image.alt}<PhotoCredit photo={image} /></figcaption>
                    {source && <a href={source.href} target="_blank" rel="noopener noreferrer" className="bp-source-link">{source.label} <ExternalLink size={14} aria-hidden="true" /></a>}
                  </div>
                </figure>}
                {!image && source && <a href={source.href} target="_blank" rel="noopener noreferrer" className="bp-source-link">{source.label} <ExternalLink size={14} aria-hidden="true" /></a>}
              </div>
            </div> : <div className="bp-editorial-heading">
              <p className="bp-eyebrow">{section.eyebrow}</p>
              <h2>{section.title}</h2>
              <p className="bp-editorial-lead">{section.text}</p>
            </div>}
            {section.cards && <div className={`bp-editorial-card-grid${section.cards.some(card => card.photo) ? " bp-editorial-card-grid--photos" : ""}`}>{section.cards.map(card => {
              const content = <>
                {card.label && <span>{card.label}</span>}
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {card.href && <Link href={card.href} aria-label={`Read more about ${card.title}`}>Read more <ArrowRight size={15} aria-hidden="true" /></Link>}
              </>;
              return card.photo ? <article key={card.title} className="bp-editorial-card--photo">
                <figure className="bp-editorial-card-photo">
                  <div className="bp-editorial-card-photo-frame"><ResponsivePhoto photo={card.photo} width={1280} height={720} sizes="(max-width:700px) 100vw, 50vw" /></div>
                  <figcaption>{card.photo.alt}<PhotoCredit photo={card.photo} /></figcaption>
                </figure>
                <div className="bp-editorial-card-body">{content}</div>
              </article> : <article key={card.title}>{content}</article>;
            })}</div>}
          </div>
        </section>
        {index === 0 && featurePlacement === "after-intro" && feature}
        {index === 0 && gallery && gallery.length > 0 && <section className="bp-related-photo-section" aria-label={`Photographs related to ${title}`}>
          <div className={`bp-shell bp-related-photo-grid bp-related-photo-grid--${Math.min(gallery.length, 4)}`}>
            {gallery.map(({ photo, label }) => <figure key={photo.src}>
              <ResponsivePhoto photo={photo} width={750} height={470} sizes="(max-width:700px) 100vw, 50vw" />
              <figcaption>{label}<PhotoCredit photo={photo} /></figcaption>
            </figure>)}
          </div>
        </section>}
        </Fragment>
      )}</div>
      {action && <section className={`bp-editorial-cta${action.photo ? " bp-editorial-cta--photo" : ""}`}>
        {action.photo && <div className="bp-editorial-cta-photo" aria-hidden="true">
          <ResponsivePhoto photo={action.photo} width={1800} height={1200} sizes="(max-width:700px) 100vw, 68vw" />
        </div>}
        <div className="bp-shell"><div>
          <p className="bp-eyebrow">RELATED INFORMATION</p>
          <h2>{action.label}</h2>
        </div><Link href={action.href} aria-label={`Continue: ${action.label}`}>Continue <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        {action.photo?.credit && <div className="bp-editorial-cta-credit">Photo<PhotoCredit photo={action.photo} /></div>}
      </section>}
    </main>
  </Shell>;
}

