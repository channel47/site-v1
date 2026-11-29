import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { MARK_PATH, MARK_VIEWBOX } from "@/components/site/mark";
import WorkSample from "@/components/site/work-sample";
import styles from "./landing.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Martian Grotesk, SIL OFL 1.1 (app/fonts). One variable file serves every
// style on the page; the ranges below are its wght and wdth axes, and the CSS
// asks only for wght 400–540 and wdth 100–108 through font-weight/font-stretch.
const martian = localFont({
  src: "./fonts/martian-grotesk.woff2",
  variable: "--font-martian",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 200%" }],
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

const email = "jackson@channel47.dev";
const inquiry = new URLSearchParams({
  subject: "A job for an agent",
  body: "Hi Jackson,\r\n\r\nThe task I’d love to hand off is…\r\n\r\nOur store: ",
}).toString().replaceAll("+", "%20");

export default function Page() {
  return (
    <div className={`${martian.variable} ${styles.page}`}>
      <header className={styles.masthead}>
        <svg role="img" aria-label="channel47" viewBox={MARK_VIEWBOX} width="48" height="24">
          <path d={MARK_PATH} fill="currentColor" />
        </svg>
      </header>

      <main id="main-content" className={styles.main}>
        <section className={styles.offer} aria-labelledby="offer-heading">
          <h1 id="offer-heading" className={styles.headline}>Give me a job you do every Monday.</h1>
          <div className={styles.pitch}>
            <p className={styles.lede}>
              I’m Jackson, a media buyer who builds AI agents for small e-commerce teams.
              I’ll show you how to hand it off, or build the workflow for you.
            </p>
            <p className={styles.contact}>
              <a href={`mailto:${email}?${inquiry}`}>{email}</a>
            </p>
          </div>
        </section>
        <div className={styles.sample}><WorkSample /></div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.proof}>
          <span>Tools I built</span>
          <a href="https://github.com/channel47/mcps/tree/main/google-ads">Google Ads MCP <ArrowUpRight size={13} aria-hidden="true" /></a>
          <a href="https://github.com/channel47/mcps/tree/main/bing-ads">Bing Ads MCP <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
        <nav className={styles.footerLinks} aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </footer>
    </div>
  );
}
