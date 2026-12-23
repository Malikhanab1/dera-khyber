import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { KhyberEmblem } from '../Ornaments';

export const HeroSection: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="stroke-full"
      style={{
        position: 'relative',
        height: 'calc(100vh - var(--nav-height))',
        minHeight: '560px',
        maxHeight: '920px',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* Full-bleed overhead sizzling grill visual with Ken Burns ambient video feel */}
      <div className="inner-frame" style={{ height: '100%', overflow: 'hidden', position: 'relative' }}>
        <img
          src="/images/hero-grill.jpg"
          alt="Dera Khyber Columbus overhead sizzling charcoal BBQ grill with kebabs and chutneys"
          fetchPriority="high"
          decoding="async"
          className={`hero-bg-motion ${paused ? 'is-paused' : ''}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.76) contrast(1.06)',
          }}
        />

        {/* Dynamic Ember Flicker & Vignette */}
        <div
          className="hero-ember-glow"
          style={{
            position: 'absolute',
            inset: 0,
            animationPlayState: paused ? 'paused' : 'running',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 40%, rgba(0,0,0,0.52) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle Rising Charcoal Smoke Wisps */}
        {!paused && (
          <>
            <div className="smoke-wisp" style={{ width: '180px', height: '180px', left: '42%', top: '48%', animationDelay: '0s' }} />
            <div className="smoke-wisp" style={{ width: '240px', height: '240px', left: '52%', top: '54%', animationDelay: '3s' }} />
            <div className="smoke-wisp" style={{ width: '160px', height: '160px', left: '36%', top: '58%', animationDelay: '6s' }} />
          </>
        )}

        {/* Centerpiece Cream-Filled Gold-Outlined Logo Lockup */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '2rem 1.5rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(0.6rem, 2vw, 1.8rem)',
                flexWrap: 'wrap',
              }}
            >
              <span className="hero-wordmark-text">DERA</span>
              <KhyberEmblem size={92} color="#b67f30" filled animated className="hero-center-emblem" />
              <span className="hero-wordmark-text">KHYBER</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginTop: '0.2rem',
                borderTop: '1px solid rgba(182,127,48,0.75)',
                paddingTop: '0.85rem',
                paddingLeft: '1rem',
                paddingRight: '1rem',
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#b67f30' }} />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(0.8rem, 1.25vw, 1.1rem)',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: '#efe8db',
                  textShadow: '0 2px 16px rgba(0,0,0,0.85)',
                }}
              >
                Columbus, OH · Pakistani &amp; Indian Cuisine
              </span>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#b67f30' }} />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '0.65rem',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.05rem, 1.5vw, 1.35rem)',
                letterSpacing: '0.06em',
                color: '#e0b363',
                textShadow: '0 2px 14px rgba(0,0,0,0.9)',
                marginTop: '-0.35rem',
              }}
            >
              <span dir="rtl" lang="ur">درہ خیبر ریسٹورنٹ</span>
              <span aria-hidden="true">·</span>
              <a
                href="tel:+16142752022"
                dir="ltr"
                style={{ unicodeBidi: 'isolate', color: '#e0b363', textDecoration: 'none' }}
              >
                (614) 275-2022
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right Circular Gold Pause/Play Control */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play grill ambiance animation' : 'Pause grill ambiance animation'}
          className="hero-pause-btn"
          style={{
            position: 'absolute',
            right: '1.8rem',
            bottom: '1.8rem',
            zIndex: 6,
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            border: '1px solid #b67f30',
            background: 'rgba(0,0,0,0.68)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#efe8db',
            transition: 'background 0.25s ease, transform 0.25s ease',
          }}
        >
          {paused ? <Play size={15} fill="#efe8db" /> : <Pause size={15} fill="#efe8db" />}
        </button>
      </div>

      <style>{`
        .hero-wordmark-text {
          font-family: var(--font-display);
          font-size: clamp(3rem, 7.6vw, 6.8rem);
          line-height: 0.92;
          letter-spacing: 0.08em;
          color: #efe8db;
          -webkit-text-stroke: 1.5px #b67f30;
          text-shadow: 0 12px 42px rgba(0, 0, 0, 0.72);
        }
        @media (max-width: 767px) {
          .hero-center-emblem {
            width: 56px !important;
            height: 56px !important;
          }
          .hero-pause-btn {
            bottom: 4.5rem !important;
            right: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
};
