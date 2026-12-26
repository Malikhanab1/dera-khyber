import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATS_NEW_ITEMS } from '../../data/siteData';

export const WhatsNewCarousel: React.FC = () => {
  const total = WHATS_NEW_ITEMS.length;
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, 6800);
    return () => clearInterval(id);
  }, [total]);

  const leftIdx = (active - 1 + total) % total;
  const rightIdx = (active + 1) % total;
  const visible = [
    { item: WHATS_NEW_ITEMS[leftIdx], role: 'left' as const, idx: leftIdx },
    { item: WHATS_NEW_ITEMS[active], role: 'center' as const, idx: active },
    { item: WHATS_NEW_ITEMS[rightIdx], role: 'right' as const, idx: rightIdx },
  ];

  return (
    <section
      className="stroke-full"
      style={{
        background: '#000000',
        padding: '5.5rem 0 6.5rem',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 2.5rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.96rem',
            letterSpacing: '0.06em',
            color: 'var(--text-cream)',
            fontWeight: 600,
            margin: '0 0 1.25rem',
          }}
        >
          What&apos;s New?
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 3.2vw, 2.95rem)',
            lineHeight: 1.2,
            maxWidth: '980px',
            margin: '0 auto 4rem',
            color: 'var(--text-cream)',
            fontWeight: 400,
          }}
        >
          From Dera Khyber milestones to seasonal celebrations, find out what&apos;s going on at a location near you
        </h2>

        {/* 3-Card Centered Carousel */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(1rem, 2.6vw, 2.6rem)',
            maxWidth: '1240px',
            margin: '0 auto',
          }}
          className="whatsnew-stage"
        >
          {/* Thin gold left chevron */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous highlight"
            style={{
              flexShrink: 0,
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gold)',
              transition: 'transform 0.25s ease, color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--gold-bright)';
              e.currentTarget.style.transform = 'translateX(-3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--gold)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <ChevronLeft size={36} strokeWidth={1.1} />
          </button>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.26fr 1fr',
              alignItems: 'center',
              gap: 'clamp(1rem, 3vw, 3.2rem)',
              flex: 1,
              minWidth: 0,
            }}
            className="whatsnew-cards-row"
          >
            {visible.map(({ item, role, idx }) => {
              const isCenter = role === 'center';
              return (
                <motion.article
                  key={`${role}-${item.id}`}
                  layout
                  initial={{ opacity: isCenter ? 0.65 : 0.35, scale: isCenter ? 0.94 : 0.78 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.56,
                    scale: isCenter ? 1 : 0.84,
                  }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => !isCenter && setActive(idx)}
                  className={isCenter ? 'whatsnew-card--center' : 'whatsnew-card--side'}
                  style={{
                    background: 'var(--bg-cream)',
                    color: '#141210',
                    cursor: isCenter ? 'default' : 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ aspectRatio: '4 / 3.3', overflow: 'hidden', background: '#141210' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.7s ease',
                      }}
                    />
                  </div>

                  <div
                    style={{
                      padding: isCenter ? '2rem 1.75rem 1.7rem' : '1.45rem 1.25rem 1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                      flex: 1,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: isCenter ? 'clamp(1.3rem, 1.85vw, 1.75rem)' : 'clamp(1rem, 1.2vw, 1.22rem)',
                        lineHeight: 1.22,
                        margin: 0,
                        color: '#141210',
                        fontWeight: 400,
                      }}
                    >
                      {item.title}
                    </h3>

                    <Link
                      to={item.link}
                      className="btn-ochre"
                      style={{
                        width: '100%',
                        fontSize: isCenter ? '0.92rem' : '0.78rem',
                        padding: isCenter ? '0.92rem 1.2rem' : '0.72rem 0.9rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Thin gold right chevron */}
          <button
            type="button"
            onClick={next}
            aria-label="Next highlight"
            style={{
              flexShrink: 0,
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gold)',
              transition: 'transform 0.25s ease, color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--gold-bright)';
              e.currentTarget.style.transform = 'translateX(3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--gold)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <ChevronRight size={36} strokeWidth={1.1} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .whatsnew-cards-row {
            grid-template-columns: 1fr !important;
          }
          .whatsnew-card--side {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
