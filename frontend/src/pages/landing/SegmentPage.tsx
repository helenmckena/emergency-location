import { Link, Navigate, useParams } from 'react-router-dom';

import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { useLocale } from '../../app/providers/LocaleContext';
import {
  SEGMENT_SLUGS,
  segmentCommon,
  segmentPages,
  type SegmentSlug,
} from '../../i18n/segmentPages';
import './site-sections.css';

const EMAIL = 'z_tursynova@kbtu.kz';

export function SegmentPage() {
  const { slug } = useParams();
  const { locale } = useLocale();

  if (!slug || !SEGMENT_SLUGS.includes(slug as SegmentSlug)) {
    return <Navigate to="/" replace />;
  }

  const key = slug as SegmentSlug;
  const c = segmentPages[locale][key];
  const common = segmentCommon[locale];
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `${common.emailSubject}: ${c.tag}`,
  )}`;

  return (
    <div className="page lp-page">
      <Header />

      <main className="lp">
        <section className="lp-hero sg-hero">
          <div className="lp-hero__text">
            <Link to="/" className="sg-back">
              {common.back}
            </Link>
            <span className="sx-tag">{c.tag}</span>
            <h1 className="lp-title sg-title">{c.title}</h1>
            <p className="lp-lead">{c.lead}</p>
            <div className="lp-actions">
              <a href={mailto} className="lp-button">
                {c.ctaButton}
              </a>
            </div>
          </div>
        </section>

        <section className="lp-section">
          <h2 className="lp-heading">{c.painTitle}</h2>
          <ul className="sx-points sg-pain">
            {c.pain.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="lp-section">
          <h2 className="lp-heading">{c.valueTitle}</h2>
          <ul className="lp-grid lp-grid--3">
            {c.value.map((v) => (
              <li key={v.title} className="lp-card">
                <h3 className="lp-card__title">{v.title}</h3>
                <p className="lp-card__text">{v.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="lp-section">
          <h2 className="lp-heading">{c.stepsTitle}</h2>
          <ol className="sg-steps">
            {c.steps.map((s, i) => (
              <li key={s}>
                <span className="sg-steps__n">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </section>

        <section className="lp-section">
          <div className="lp-card sg-cta">
            <h2 className="lp-heading">{c.ctaTitle}</h2>
            <p className="lp-text">{c.ctaText}</p>
            <a href={mailto} className="lp-button">
              {c.ctaButton}
            </a>
            <p className="sg-note">{c.note}</p>
          </div>
        </section>

        <section className="lp-section">
          <h2 className="lp-heading">{common.others}</h2>
          <div className="sg-others">
            {SEGMENT_SLUGS.filter((s) => s !== key).map((s) => (
              <Link key={s} to={`/for/${s}`} className="lp-button lp-button--ghost">
                {segmentPages[locale][s].tag}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
