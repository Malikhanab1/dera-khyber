import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PRESS_ARTICLES } from '../../data/siteData';
import { PublicationLogo } from '../Ornaments';

export const PressGridSection: React.FC = () => {
  return (
    <section
      className="stroke-full"
      style={{
        background: '#000',
        padding: '6rem 0 6.5rem',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 3.8vw, 3.4rem)',
            textAlign: 'center',
            color: 'var(--text-cream)',
            margin: '0 0 3.6rem',
            fontWeight: 400,
          }}
        >
          Reels, Press &amp; Reviews
        </h2>

        <div
          className="press-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.35rem',
          }}
        >
          {PRESS_ARTICLES.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
            >
              {article.url ? (
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="press-card" style={{ height: '100%' }}>
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', background: '#111' }}>
                    <img
                      src={article.image}
                      alt={article.headline}
                      loading="lazy"
                      decoding="async"
                      className="press-card__img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      background: 'var(--bg-cream)',
                      color: '#000',
                      padding: '1.75rem 1.35rem 1.9rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'center',
                      gap: '1.1rem',
                      flex: 1,
                    }}
                  >
                    <div style={{ minHeight: '40px', display: 'flex', alignItems: 'center' }}>
                      <PublicationLogo name={article.publication} />
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        lineHeight: 1.38,
                        margin: 0,
                        color: '#141210',
                      }}
                    >
                      {article.headline}
                    </p>
                  </div>
                </a>
              ) : (
                <Link to="/press" className="press-card" style={{ height: '100%' }}>
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', background: '#111' }}>
                    <img
                      src={article.image}
                      alt={article.headline}
                      loading="lazy"
                      decoding="async"
                      className="press-card__img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      background: 'var(--bg-cream)',
                      color: '#000',
                      padding: '1.75rem 1.35rem 1.9rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'center',
                      gap: '1.1rem',
                      flex: 1,
                    }}
                  >
                    <div style={{ minHeight: '40px', display: 'flex', alignItems: 'center' }}>
                      <PublicationLogo name={article.publication} />
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        lineHeight: 1.38,
                        margin: 0,
                        color: '#141210',
                      }}
                    >
                      {article.headline}
                    </p>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.6rem' }}>
          <Link to="/press" className="btn-gold-outline">
            Watch All Reels &amp; Press
          </Link>
        </div>

        {/* Tiny symmetrical gold lantern/diamond corner accents matching tail_06.jpg */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '1.1rem',
            bottom: '1.3rem',
            width: '10px',
            height: '14px',
            background: 'linear-gradient(180deg, var(--gold-bright) 0%, #9c6a18 100%)',
            clipPath: 'polygon(50% 0%, 100% 35%, 82% 100%, 18% 100%, 0% 35%)',
            opacity: 0.9,
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '1.1rem',
            bottom: '1.3rem',
            width: '10px',
            height: '14px',
            background: 'linear-gradient(180deg, var(--gold-bright) 0%, #9c6a18 100%)',
            clipPath: 'polygon(50% 0%, 100% 35%, 82% 100%, 18% 100%, 0% 35%)',
            opacity: 0.9,
          }}
        />
      </div>

      <style>{`
        @media (max-width: 1180px) {
          .press-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .press-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
