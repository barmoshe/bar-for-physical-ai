import { buildMailtoHref, buildWhatsAppHref, contactEmail } from "@/src/lib/contact";
import { SITE } from "./data";
import GearScene from "./GearScene";
import { GearLine } from "./GearLine";
import EmailButton from "./EmailButton";

// One-page application site for Bar Moshe, built by hand in the team's own look:
// their LinkedIn covers (black with a glossy coral gear; coral with a black line gear,
// "On a mission to help hardware engineers / Build Better Products, Faster").
// Copy lives in data.ts (bar_builds/jobs/applications-2026-12-13/pages.mjs, entry
// "physical-ai"). Do not re-run make-page.mjs for this site: it overwrites this file.
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + SITE.cv;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Work = { title: string; meta: string; href?: string; img?: string; alt?: string };

export default function App() {
  const waHref = buildWhatsAppHref(`Hi Bar, saw your page. Let's talk about the ${SITE.role} role.`);
  const mailHref = buildMailtoHref(`Bar Moshe, ${SITE.role}`);
  const work = SITE.work as Work[];
  const featured = work.filter((w) => w.img);
  const rest = work.filter((w) => !w.img);

  return (
    <div className="pa-root">
      <a className="pa-skip" href="#main">{SITE.t.skip}</a>

      <section className="pa-hero" aria-labelledby="hero-h">
        <GearScene className="pa-scene" />
        <header className="pa-wrap pa-nav">
          <span className="pa-mark">bar <span>for physical AI</span></span>
          <a className="pa-btn pa-btn-sm" href={CV_HREF}>{SITE.t.cv}</a>
        </header>
        <div className="pa-wrap pa-hero-body" id="main">
          <div className="pa-banner">
            <p className="pa-kicker">Bar Moshe · AI Engineer</p>
            <h1 id="hero-h">{SITE.hero.title}</h1>
          </div>
          <p className="pa-lead">{SITE.hero.lead}</p>
          <div className="pa-ctas">
            <a className="pa-btn" href={waHref}>WhatsApp</a>
            <EmailButton href={mailHref} email={contactEmail} className="pa-ghost">Email</EmailButton>
            <a className="pa-ghost" href={CV_HREF}>{SITE.t.cv}</a>
          </div>
          <p className="pa-trust">{SITE.trust}</p>
        </div>
      </section>

      <section className="pa-band" aria-labelledby="fit-h">
        <GearLine className="pa-band-gear pa-band-gear-a" />
        <GearLine className="pa-band-gear pa-band-gear-b" />
        <div className="pa-wrap">
          <div className="pa-banner pa-banner-ink">
            <p className="pa-kicker">{SITE.hero.eyebrow}</p>
            <h2 id="fit-h">{SITE.fitTitle}</h2>
          </div>
          <div className="pa-cards">
            {SITE.cards.map((c) => (
              <article key={c.title} className="pa-card">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pa-wrap pa-work" aria-labelledby="work-h">
        <div className="pa-banner pa-banner-ink">
          <p className="pa-kicker">Things I built</p>
          <h2 id="work-h">{SITE.workTitle}</h2>
        </div>
        <div className="pa-work-grid">
          {featured.map((w) => (
            <a key={w.title} className="pa-feature" href={w.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BASE + w.img} alt={w.alt ?? ""} width={640} height={1684} loading="lazy" />
              <span className="pa-feature-x">
                <span className="pa-tag">Hardware</span>
                <span className="pa-work-t">{w.title}</span>
                <span className="pa-work-m">{w.meta}</span>
                <span className="pa-more">The code on GitHub</span>
              </span>
            </a>
          ))}
          <div className="pa-list">
            {rest.map((w) =>
              w.href ? (
                <a key={w.title} className="pa-row" href={w.href}>
                  <span className="pa-work-t">{w.title}</span>
                  <span className="pa-work-m">{w.meta}</span>
                </a>
              ) : (
                <div key={w.title} className="pa-row">
                  <span className="pa-work-t">{w.title}</span>
                  <span className="pa-work-m">{w.meta}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="pa-close" aria-labelledby="close-h">
        <GearLine className="pa-close-gear" line="#ec7a68" ground="#0b0b0b" width={0.04} />
        <div className="pa-wrap">
          <div className="pa-banner">
            <p className="pa-kicker">Tel Aviv · happy to grab a coffee</p>
            <h2 id="close-h">{SITE.close}</h2>
          </div>
          <div className="pa-ctas">
            <a className="pa-btn" href={waHref}>WhatsApp</a>
            <EmailButton href={mailHref} email={contactEmail} className="pa-ghost">{contactEmail}</EmailButton>
            <a className="pa-ghost" href={CV_HREF}>{SITE.t.cv}</a>
          </div>
        </div>
      </section>

      <footer className="pa-wrap pa-foot">
        <p>Built by Bar Moshe as part of an application. Not affiliated with or endorsed by the company. The gear is drawn after the team&apos;s LinkedIn covers.</p>
      </footer>
    </div>
  );
}
