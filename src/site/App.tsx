import { buildMailtoHref, buildWhatsAppHref } from "@/src/lib/contact";
import { SITE } from "./data";

// One-page application site for Bar Moshe, generated from data.ts by
// bar_builds/jobs/applications-2026-12-13/make-page.mjs. Copy is factual,
// first person, sourced from bar_builds/jobs/cv.md. Not affiliated with the company.
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + SITE.cv;

function Flow() {
  const n = SITE.flow.length;
  const xs = SITE.flow.map((_, i) => Math.round((60 + (i * 280) / (n - 1)) * 100) / 100);
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className="bf-flow">
      <rect x="6" y="6" width="388" height="288" rx="18" className="bf-flow-frame" />
      <text x="28" y="44" className="bf-flow-cap">{SITE.flowCaption}</text>
      <path d={`M ${xs[0]} 160 L ${xs[n - 1]} 160`} className="bf-flow-line" />
      {SITE.flow.map((label, i) => (
        <g key={label}>
          <circle cx={xs[i]} cy={160} r={i === n - 1 ? 22 : 15} className={i === n - 1 ? "bf-node bf-node-end" : "bf-node"} />
          <text x={xs[i]} y={i % 2 ? 214 : 118} textAnchor="middle" className="bf-flow-label">{label}</text>
        </g>
      ))}
      <text x="372" y="268" textAnchor="end" className="bf-flow-sig">bar for {SITE.companyShort}</text>
    </svg>
  );
}

export default function App() {
  const waHref = buildWhatsAppHref(`Hi Bar, saw your page for ${SITE.company}. Let's talk about the ${SITE.role} role.`);
  const mailHref = buildMailtoHref(`Bar Moshe, ${SITE.role} at ${SITE.company}`);
  return (
    <div className="bf-root" lang={SITE.lang} dir={SITE.dir}>
      <a className="bf-skip" href="#main">{SITE.t.skip}</a>
      <header className="bf-wrap">
        <nav className="bf-nav" aria-label="Primary">
          <span className="bf-wordmark">bar <span>for {SITE.companyShort}</span></span>
          <a className="bf-btn" href={CV_HREF}>{SITE.t.cv}</a>
        </nav>
      </header>
      <main id="main">
        <section className="bf-wrap bf-hero">
          <div>
            <p className="bf-eyebrow">{SITE.hero.eyebrow}</p>
            <h1>{SITE.hero.title}</h1>
            <p className="bf-lead">{SITE.hero.lead}</p>
            <div className="bf-cta">
              <a className="bf-btn" href={waHref}>WhatsApp</a>
              <a className="bf-ghost" href={mailHref}>Email</a>
              <a className="bf-ghost" href={CV_HREF}>{SITE.t.cv}</a>
            </div>
            <p className="bf-trust">{SITE.trust}</p>
          </div>
          <Flow />
        </section>

        <section className="bf-wrap bf-section" aria-labelledby="fit-h">
          <h2 className="bf-h2" id="fit-h">{SITE.fitTitle}</h2>
          <div className="bf-grid">
            {SITE.cards.map((c) => (
              <article className="bf-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bf-wrap bf-section" aria-labelledby="work-h">
          <h2 className="bf-h2" id="work-h">{SITE.workTitle}</h2>
          <div className="bf-work">
            {SITE.work.map((w) =>
              "img" in w && w.img ? (
                <a key={w.title} className="bf-has-img" href={w.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + w.img} alt={w.alt} width={120} height={160} loading="lazy" />
                  <span className="bf-work-x">
                    <span className="bf-work-t">{w.title}</span>
                    <span className="bf-work-m">{w.meta}</span>
                  </span>
                </a>
              ) : w.href ? (
                <a key={w.title} href={w.href}>
                  <span className="bf-work-t">{w.title}</span>
                  <span className="bf-work-m">{w.meta}</span>
                </a>
              ) : (
                <div key={w.title}>
                  <span className="bf-work-t">{w.title}</span>
                  <span className="bf-work-m">{w.meta}</span>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="bf-wrap bf-section bf-close" aria-labelledby="close-h">
          <h2 className="bf-h2" id="close-h">{SITE.close}</h2>
          <div className="bf-cta">
            <a className="bf-btn" href={waHref}>WhatsApp</a>
            <a className="bf-ghost" href={mailHref}>1barmoshe1@gmail.com</a>
          </div>
        </section>
      </main>
      <footer className="bf-foot">
        <div className="bf-wrap">{SITE.t.foot}</div>
      </footer>
    </div>
  );
}
