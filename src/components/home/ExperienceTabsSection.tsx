import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPERIENCE_TABS } from '../../data/siteData';

export const ExperienceTabsSection: React.FC = () => {
  const [activeId, setActiveId] = useState('hospitality');
  const activeTab = EXPERIENCE_TABS.find((t) => t.id === activeId) || EXPERIENCE_TABS[2];

  return (
    <section
      className="stroke-full"
      style={{
        position: 'relative',
        minHeight: '760px',
        background: '#000',
        overflow: 'hidden',
      }}
    >
      <div
        className="inner-frame"
        style={{
          position: 'relative',
          minHeight: '760px',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Crossfading Full-Bleed Atmospheric Background */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeTab.id}
            src={activeTab.image}
            alt={activeTab.title}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0.25, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.68)',
            }}
          />
        </AnimatePresence>

        {/* Left Dark Gradient Scrim for Crisp Legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.18) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Left-Aligned Stacked Cream Tab Cards */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            width: '100%',
            maxWidth: '490px',
            padding: '4.5rem 0 4.5rem 4rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
          }}
          className="experience-stack"
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.84rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#efe8db',
              textShadow: '0 2px 14px rgba(0,0,0,0.88)',
              marginBottom: '0.6rem',
            }}
          >
            The Dera Khyber Experience
          </span>

          {EXPERIENCE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <div
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(tab.id);
                  }
                }}
                style={{
                  position: 'relative',
                  background: isActive ? 'var(--bg-cream)' : 'rgba(239, 232, 219, 0.88)',
                  color: '#000',
                  border: isActive ? '1px solid var(--gold)' : '1px solid rgba(182,127,48,0.45)',
                  padding: isActive ? '5px' : '0',
                  cursor: 'pointer',
                  transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  style={{
                    border: isActive ? '1px solid var(--gold)' : 'none',
                    padding: isActive ? '1.65rem 1.8rem' : '1.25rem 1.8rem',
                    position: 'relative',
                  }}
                >
                  {isActive && (
                    <>
                      <span className="notched-plaque__dot notched-plaque__dot--tl" />
                      <span className="notched-plaque__dot notched-plaque__dot--tr" />
                      <span className="notched-plaque__dot notched-plaque__dot--bl" />
                      <span className="notched-plaque__dot notched-plaque__dot--br" />
                    </>
                  )}

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.35rem, 1.85vw, 1.75rem)',
                      margin: 0,
                      color: '#000',
                      fontWeight: 400,
                    }}
                  >
                    {tab.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.08rem',
                            lineHeight: 1.55,
                            color: '#1f1a13',
                            margin: '0.85rem 0 1.25rem',
                          }}
                        >
                          {tab.description}
                        </p>
                        <Link
                          to={tab.ctaLink}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.9rem',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            color: '#6b470c',
                            textDecoration: 'underline',
                            textUnderlineOffset: '5px',
                          }}
                        >
                          {tab.ctaLabel}
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .experience-stack {
            padding: 3rem 1.25rem !important;
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
};
