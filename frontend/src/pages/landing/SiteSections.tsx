import { Link } from 'react-router-dom';
import { SEGMENT_SLUGS, segmentCommon } from '../../i18n/segmentPages';
import { useLocale } from '../../app/providers/LocaleContext';
import { siteContent } from '../../i18n/site';

// Вставьте ссылку на ваш Instagram (профиль или пост с видео).
// Пока строка пустая, иконка Instagram не показывается.
export const INSTAGRAM_URL: string = 'https://www.instagram.com/emergency_geolocation/';
// Ссылка на презентацию (Google Slides/Docs с доступом «все, у кого есть ссылка»).
// Пока строка пустая, кнопка презентации не показывается.
export const PRESENTATION_URL: string =
  'https://drive.google.com/drive/folders/1DlFQirmLyYEeRtTzqWIKOJLOr7zD061N';
// Видео проекта (Instagram Reel).
export const VIDEO_URL: string =
  'https://www.instagram.com/reel/DhDPkDhIa0S/';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const EMAIL = 'z_tursynova@kbtu.kz';
const TELEGRAM = 'jemapellezhasmin';
const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=76.9236%2C43.2545%2C76.9336%2C43.2605&layer=mapnik&marker=43.2575%2C76.9286';

export function SiteSections() {
  const { locale } = useLocale();
  const c = siteContent[locale];

  return (
    <>
      <section className="lp-section" id="segments">
        <h2 className="lp-heading">{c.segments.title}</h2>
        <p className="lp-text">{c.segments.text}</p>

        <ul className="lp-grid lp-grid--3 sx-segments">
          {c.segments.items.map((item, idx) => (
            <li key={item.tag} className="lp-card sx-segment">
              <span className="sx-tag">{item.tag}</span>
              <h3 className="lp-card__title">{item.title}</h3>
              <p className="sx-label">{c.segments.pain}</p>
              <p className="lp-card__text">{item.pain}</p>
              <p className="sx-label">{c.segments.value}</p>
              <p className="lp-card__text">{item.value}</p>
              <ul className="sx-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link
                className="sx-segment-link"
                to={`/for/${SEGMENT_SLUGS[idx]}`}
              >
                {segmentCommon[locale].open} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-section" id="about">
        <h2 className="lp-heading">{c.about.title}</h2>

        <div className="sx-about">
          <div className="lp-card">
            <h3 className="lp-card__title">{c.about.ideaTitle}</h3>
            {c.about.idea.map((paragraph) => (
              <p key={paragraph} className="lp-card__text sx-p">
                {paragraph}
              </p>
            ))}
            <h3 className="lp-card__title sx-gap">{c.about.modelTitle}</h3>
            <p className="lp-card__text">{c.about.model}</p>
          </div>

          <div className="sx-media">
            <h3 className="lp-card__title">{c.about.videoTitle}</h3>
            <p className="lp-card__text sx-p">{c.about.videoText}</p>
            {VIDEO_URL && (
              <a
                className="lp-button"
                href={VIDEO_URL}
                target="_blank"
                rel="noreferrer"
              >
                {c.about.videoButton}
              </a>
            )}
            {INSTAGRAM_URL && (
              <a
                className="sx-insta"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
                Instagram
              </a>
            )}

            <h3 className="lp-card__title sx-gap">
              {c.about.presentationTitle}
            </h3>
            {PRESENTATION_URL && (
              <a
                className="lp-button"
                href={PRESENTATION_URL}
                target="_blank"
                rel="noreferrer"
              >
                {c.about.presentationButton}
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="lp-section" id="gallery">
        <h2 className="lp-heading">{c.gallery.title}</h2>
        <p className="lp-text">{c.gallery.text}</p>

        <ul className="sx-gallery">
          {c.gallery.items.map((item) => (
            <li key={item.src} className="sx-figure">
              <img src={item.src} alt={item.alt} />
              <span>{item.caption}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-section" id="news">
        <h2 className="lp-heading">{c.news.title}</h2>
        <p className="lp-text">
          {c.news.text} {c.news.note}
        </p>

        <ol className="sx-timeline">
          {c.news.items.map((item) => (
            <li key={item.title} className="sx-news">
              <time className="sx-news__date">{item.date}</time>
              <h3 className="lp-card__title">{item.title}</h3>
              <p className="lp-card__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lp-section" id="team">
        <h2 className="lp-heading">{c.team.title}</h2>
        <p className="lp-text">{c.team.text}</p>

        <ul className="lp-grid lp-grid--3">
          {c.team.people.map((person) => (
            <li key={person.name} className="lp-card sx-person">
              <img src={person.photo} alt={person.name} />
              <h3 className="lp-card__title">{person.name}</h3>
              <p className="sx-role">{person.role}</p>
              <p className="lp-card__text">{person.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-section" id="contacts">
        <h2 className="lp-heading">{c.contacts.title}</h2>
        <p className="lp-text">{c.contacts.text}</p>

        <div className="sx-contacts">
          <div className="lp-card">
            <p className="sx-label">{c.contacts.place}</p>
            <p className="lp-card__text sx-p">{c.contacts.placeText}</p>

            <p className="sx-label">{c.contacts.email}</p>
            <p className="sx-p">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>

            <p className="sx-label">{c.contacts.telegram}</p>
            <p className="sx-p">
              <a href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noreferrer">
                @{TELEGRAM}
              </a>
            </p>

            {INSTAGRAM_URL && (
              <a
                className="sx-insta"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
                Instagram
              </a>
            )}
          </div>

          <iframe
            className="sx-map"
            title={c.contacts.mapTitle}
            src={MAP_SRC}
           
          />
        </div>
      </section>
    </>
  );
}
