import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpen, Briefcase, Building2, ChevronDown,
  ClipboardCheck, Factory, FileText, Globe, Handshake, Mail, MapPin, Megaphone,
  Search, Sprout, Store, TrendingUp, Users,
} from "lucide-react";
import { Shell } from "../components";
import { ResponsivePhoto } from "../ResponsivePhoto";
import { PhotoCredit } from "../PhotoCredit";
import { realPhotos } from "../realPhotos";
import styles from "./membership.module.css";

export const metadata: Metadata = {
  title: "Membership | Mengo Chamber of Commerce",
  description: "Explore membership, business connections and enterprise development across Buganda. Apply to Mengo Chamber of Commerce and track your application.",
};

const benefits = [
  { icon: Handshake, title: "Business networking", text: "Build relationships with enterprises, professionals and institutions through business-to-business engagement." },
  { icon: TrendingUp, title: "Enterprise development", text: "Explore guidance on business planning, management skills and improving enterprise competitiveness." },
  { icon: Globe, title: "Market connections", text: "Discover trade opportunities, suppliers, commercial centres and potential business partnerships." },
  { icon: Megaphone, title: "Business advocacy", text: "Contribute to a shared business voice and dialogue on issues affecting enterprise development." },
  { icon: BookOpen, title: "Knowledge & skills", text: "Explore training, mentorship, market information and opportunities to share business experience." },
  { icon: Building2, title: "Institutional connections", text: "Engage with the wider commercial and institutional ecosystem of Buganda." },
];

const audiences = [
  { icon: Store, title: "Small & medium enterprises" },
  { icon: Building2, title: "Corporate organisations" },
  { icon: Users, title: "SACCOs & cooperatives" },
  { icon: Briefcase, title: "Entrepreneurs & startups" },
  { icon: Factory, title: "Manufacturers & traders" },
  { icon: Sprout, title: "Agricultural enterprises" },
];

const countyLinks = [
  { title: "Discover businesses", text: "Find publicly documented enterprises by county and sector.", href: "/businesses/discover" },
  { title: "Business by county", text: "Explore the regional Chamber clusters and commercial networks.", href: "/centres" },
  { title: "Kabaka’s markets & centres", text: "Discover trading destinations and local commercial activity.", href: "/commercial-centres" },
];

const steps = [
  { icon: FileText, title: "Complete your application", text: "Provide your organisation, business sector, location and contact details online." },
  { icon: ClipboardCheck, title: "Submit for review", text: "Check your details and keep the application reference returned after submission." },
  { icon: Search, title: "Track your application", text: "Use your application reference and the email address you supplied to check progress." },
  { icon: Mail, title: "Receive confirmation", text: "The Chamber confirms eligibility, any applicable fees and the next steps." },
];

const questions = [
  { question: "Who can apply for Chamber membership?", answer: "Businesses, institutions, professionals and enterprise groups interested in the Chamber's work can submit an expression of interest. The Chamber confirms formal eligibility and membership categories during its review." },
  { question: "How do I apply?", answer: "Complete the online application with your organisation and contact details. After submission, keep the reference provided so that you can check your application status.", href: "/membership/apply", link: "Open membership application" },
  { question: "What are the membership fees?", answer: "No payment is required to submit this online application. Membership categories, fees and any payment arrangements are confirmed through official Chamber channels." },
  { question: "Can a business outside Buganda apply?", answer: "You can contact the Chamber about your organisation's interest in participating. Eligibility for businesses outside Buganda is subject to the Chamber's membership arrangements.", href: "/contact", link: "Contact the Chamber" },
  { question: "How can I track my application?", answer: "Use the application reference and email address you supplied on the application status page. A submission confirmation does not mean membership has been approved.", href: "/membership/status", link: "Track application status" },
  { question: "What support does the Chamber provide?", answer: "The Chamber's strategic direction includes business development, trade facilitation, training and mentorship, advocacy, investment connections and market intelligence. Confirm specific programme availability with the Chamber.", href: "/services", link: "Explore Chamber services" },
];

export default function Membership() {
  return (
    <Shell>
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="membership-title">
          <div className={styles.shell}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Membership</span>
            </nav>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Membership</p>
                <h1 id="membership-title">Together, we grow business <span>across Buganda.</span></h1>
                <p className={styles.lead}>Connect with entrepreneurs, enterprises and institutions working towards a stronger economy and improved livelihoods.</p>
                <div className={styles.actions}>
                  <Link href="/membership/apply" className={styles.primary}>Apply for membership <ArrowRight size={18} aria-hidden="true" /></Link>
                  <Link href="/membership/status" className={styles.secondary}>Track application <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
                <p className={styles.applicationNote}>No payment is required to submit an expression of interest.</p>
              </div>
              <figure className={styles.heroPhoto}>
                <div className={styles.heroImage}>
                  <ResponsivePhoto photo={realPhotos.ceoRetreatSession} width={1800} height={1200} loading="eager" fetchPriority="high" sizes="(max-width: 850px) 100vw, 53vw" />
                </div>
                <figcaption>Business dialogue at the Buganda CEOs Retreat.<PhotoCredit photo={realPhotos.ceoRetreatSession} /></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <nav className={styles.sectionNav} aria-label="Membership page sections">
          <div className={styles.shell}>
            <a href="#benefits">Why join</a>
            <a href="#who-can-join">Who can join</a>
            <a href="#across-buganda">Across Buganda</a>
            <a href="#how-to-apply">How to apply</a>
            <a href="#membership-faq">FAQs</a>
          </div>
        </nav>

        <section className={styles.section} id="benefits" aria-labelledby="benefits-title">
          <div className={styles.shell}>
            <div className={styles.sectionHeading} data-chamber-reveal>
              <div><p className={styles.eyebrow}>Why membership matters</p><h2 id="benefits-title">A stronger business network.</h2></div>
              <p>The Chamber brings enterprise development, commercial relationships and a collective business voice into one institutional framework.</p>
            </div>
            <div className={styles.benefitsGrid}>
              {benefits.map(({ icon: Icon, title, text }) => (
                <article className={styles.benefit} key={title} data-chamber-reveal>
                  <div className={styles.icon}><Icon size={27} strokeWidth={1.65} aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className={styles.serviceNote}><p>These are areas of the Chamber’s strategic support. Specific services and programme eligibility are confirmed by the Chamber.</p><Link href="/services" className={styles.textLink}>Explore Chamber services <ArrowRight size={16} aria-hidden="true" /></Link></div>
          </div>
        </section>

        <section className={styles.audienceSection} id="who-can-join" aria-labelledby="audience-title">
          <div className={styles.shell}>
            <div className={styles.sectionHeading} data-chamber-reveal>
              <div><p className={styles.eyebrow}>Who can join</p><h2 id="audience-title">For businesses at every stage.</h2></div>
              <p>From emerging entrepreneurs to established organisations, these are the communities the Chamber aims to engage. Formal eligibility is confirmed upon review.</p>
            </div>
            <div className={styles.audienceGrid}>
              <div className={styles.audiencePhotos} data-chamber-reveal>
                <figure>
                  <div className={styles.storyImage}><ResponsivePhoto photo={realPhotos.enterpriseGroup} width={1600} height={1066} sizes="(max-width: 850px) 100vw, 40vw" /></div>
                  <figcaption>Enterprise team at Rexba Ltd.<PhotoCredit photo={realPhotos.enterpriseGroup} /></figcaption>
                </figure>
                <figure>
                  <div className={styles.storyImage}><ResponsivePhoto photo={realPhotos.essuubiCommunity} width={1080} height={810} sizes="(max-width: 850px) 100vw, 20vw" /></div>
                  <figcaption>Community organisation at Essuubi Lyo Zambogo.<PhotoCredit photo={realPhotos.essuubiCommunity} /></figcaption>
                </figure>
              </div>
              <div className={styles.audienceList}>
                {audiences.map(({ icon: Icon, title }) => (
                  <article className={styles.audienceItem} key={title} data-chamber-reveal>
                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" /><h3>{title}</h3>
                  </article>
                ))}
              </div>
            </div>
            <div className={styles.audienceFooter}>
              <p>Discover enterprises and community organisations across Buganda.</p>
              <Link href="/businesses/discover" className={styles.textLink}>Discover enterprises <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <Link href="/insights/trade-exhibitions-business-growth" className={styles.storyLink}>
              <div><p className={styles.eyebrow}>Chamber in action</p><h3>Trade exhibitions and business growth</h3><p>Read how the Chamber is encouraging businesses to connect with new markets through trade exhibitions.</p></div>
              <span>Read the story <ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        <section className={styles.countySection} id="across-buganda" aria-labelledby="counties-title">
          <div className={styles.shell + " " + styles.countyGrid}>
            <div className={styles.countyCopy} data-chamber-reveal>
              <p className={styles.eyebrow}>Regional commerce</p>
              <h2 id="counties-title">One Chamber.<br />Across Buganda.</h2>
              <p className={styles.countyLead}>Explore business and commercial activity through Buganda’s 18 traditional Masaza, from local markets to established enterprise hubs.</p>
              <div className={styles.countyLinks}>
                {countyLinks.map(({ title, text, href }) => (
                  <Link key={href} href={href} className={styles.countyLink}>
                    <div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
            <div className={styles.mapPanel} data-chamber-reveal>
              <div className={styles.mapTitle}><MapPin size={20} aria-hidden="true" /><h3>Explore the 18 Masaza</h3></div>
              <figure>
                <ResponsivePhoto photo={realPhotos.masazaMap} width={622} height={734} sizes="(max-width: 850px) 90vw, 34vw" />
                <figcaption>Reference map of Buganda’s traditional counties, not present-day administrative districts.<PhotoCredit photo={realPhotos.masazaMap} /></figcaption>
              </figure>
              <Link href="/kingdom/masaza" className={styles.textLink}>Explore the traditional counties <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className={styles.section} id="how-to-apply" aria-labelledby="apply-title">
          <div className={styles.shell}>
            <div className={styles.sectionHeading} data-chamber-reveal>
              <div><p className={styles.eyebrow}>Application process</p><h2 id="apply-title">Your next step starts here.</h2></div>
              <p>Submit your expression of interest and follow its progress using the Chamber's online application service.</p>
            </div>
            <ol className={styles.steps}>
              {steps.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className={styles.step} data-chamber-reveal>
                  <div className={styles.stepTop}><span aria-label={`Step ${index + 1}`}>{index + 1}</span><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></div>
                  <h3>{title}</h3><p>{text}</p>
                </li>
              ))}
            </ol>
            <div className={styles.applyPanel} data-chamber-reveal>
              <div><h3>Ready to apply?</h3><p>No payment is required at submission. Membership is subject to review and official confirmation.</p></div>
              <div className={styles.actions}><Link href="/membership/apply" className={styles.primary}>Apply for membership <ArrowRight size={18} aria-hidden="true" /></Link><Link href="/membership/status" className={styles.secondary}>Track application <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            </div>
          </div>
        </section>

        <section className={styles.faqSection} id="membership-faq" aria-labelledby="faq-title">
          <div className={styles.shell + " " + styles.faqGrid}>
            <div>
              <p className={styles.eyebrow}>Membership information</p><h2 id="faq-title">Frequently asked questions.</h2>
              <p>Need help with your application or membership requirements?</p>
              <Link href="/contact" className={styles.textLink}>Contact the Chamber <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={styles.faqList}>
              {questions.map(({ question, answer, href, link }) => (
                <details className={styles.faq} key={question}>
                  <summary><span>{question}</span><ChevronDown size={19} aria-hidden="true" /></summary>
                  <div><p>{answer}</p>{href && link && <Link href={href} className={styles.textLink}>{link} <ArrowRight size={15} aria-hidden="true" /></Link>}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="closing-title">
          <div className={styles.closingPhoto} aria-hidden="true">
            <ResponsivePhoto photo={realPhotos.pewosaEnterprise} width={1080} height={720} sizes="(max-width: 850px) 100vw, 65vw" style={{ objectPosition: "center 18%" }} />
          </div>
          <div className={styles.shell + " " + styles.closingInner}>
            <div>
              <p className={styles.eyebrow}>Twezimbe · Uplifting Livelihoods</p>
              <h2 id="closing-title">Grow with Mengo Chamber.</h2>
              <p>Take the first step towards a more connected business community.</p>
            </div>
            <Link href="/membership/apply" className={styles.primary}>Apply for membership <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}
