import React from 'react';
import { PRESS_ARTICLES } from '../data/siteData';
import { PublicationLogo } from '../components/Ornaments';

export const PressPage: React.FC = () => {
  return (
    <div style={{ background: '#000', padding: '5rem 0 6.5rem' }}>
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
            In The News
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', margin: '0.6rem 0 0', fontWeight: 400 }}>
            Reels, Press &amp; Videos
          </h1>
        </div>

        <div className="press-page-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
          {PRESS_ARTICLES.map((article) => (
            <article key={article.id} className="press-card">
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', background: '#111' }}>
                <img loading="lazy" decoding="async" src={article.image} alt={article.headline} className="press-card__img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.8rem 1.35rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.9rem', flex: 1 }}>
                <PublicationLogo name={article.publication} />
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#825711' }}>
                  {article.date}
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 600, color: '#000', margin: 0, lineHeight: 1.35 }}>
                  {article.headline}
                </h2>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', color: '#3b3328', margin: 0, lineHeight: 1.45 }}>
                  {article.excerpt}
                </p>
                {article.url && (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.78rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#6b470c',
                      textDecoration: 'underline',
                      textUnderlineOffset: '4px',
                      marginTop: '0.3rem',
                    }}
                  >
                    {['DoorDash', 'Uber Eats', 'Grubhub'].includes(article.publication)
                      ? 'Order Online ↗'
                      : 'Watch Feature Video ↗'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1180px) {
          .press-page-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .press-page-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
