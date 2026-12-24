import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./LegalPage.module.css";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  label: string;
  title: string;
  description: string;
  sections: LegalSection[];
  otherDocument: { href: string; label: string };
};

export function LegalPage({ label, title, description, sections, otherDocument }: LegalPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" aria-label="CitiRide home" className={styles.brand}>
          <img src="/assets/citiride-logo.svg" alt="CitiRide" />
        </Link>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
      </header>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="legal-title">
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}><span /> THE CITIRIDE STANDARD</div>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.documentLabel}>{label}</p>
                <h1 id="legal-title">{title}<span>.</span></h1>
                <p className={styles.description}>{description}</p>
              </div>
              <div className={styles.heroMark} aria-hidden="true">
                <ShieldCheck strokeWidth={1.1} />
                <span>YOUR CITY.<br />YOUR RIDE.</span>
              </div>
            </div>
            <div className={styles.meta}>
              <span><span className={styles.metaDot} /> LAST UPDATED DECEMBER 24, 2026</span>
              <span>CITIRIDE MOBILITY NETWORK LTD</span>
            </div>
          </div>
        </section>

        <div className={styles.contentLayout}>
          <aside className={styles.sidebar} aria-label="On this page">
            <p className={styles.sidebarLabel}>ON THIS PAGE</p>
            <nav>
              {sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{section.title}
                </a>
              ))}
            </nav>
            <Link href={otherDocument.href} className={styles.related}>
              <span>ALSO EXPLORE</span>
              {otherDocument.label} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </aside>
          <article className={styles.article} aria-label={title}>
            {sections.map((section, index) => (
              <section id={section.id} key={section.id} className={styles.section}>
                <div className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</div>
                <div className={styles.sectionBody}>
                  <h2>{section.title}</h2>
                  {section.content}
                </div>
              </section>
            ))}
            <div className={styles.endCard}>
              <div><span>THE ROAD AHEAD</span><p>Thank you for being part of CitiRide.</p></div>
              <Link href="/">Back to home <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
