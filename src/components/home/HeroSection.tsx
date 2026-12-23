import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { KhyberEmblem } from '../Ornaments';

/**
 * Hero section faithfully matching the COTE screen recording choreography:
 * 1. Opens dark over the glowing center grill with a thin gold ring drawing itself
 * 2. Illuminates the overhead charcoal grill while revealing the bold luminous
 *    DERA [✦] KHYBER wordmark lockup
 * 3. Smoothly dissolves the center lockup after ~3.6s so the live grill takes center stage
 *    (click the subtle corner badge or pause button anytime to replay or hold)
 */
export const HeroSection: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const [stage, setStage] = useState<'ring' | 'reveal' | 'grill'>('ring');

  useEffect(() => {
    const t1 = setTimeout(() => setStage('reveal'), 650);
    const t2 = setTimeout(() => {
      if (!paused) setStage('grill');
    }, 4200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [paused]);

  const handleTogglePause = () => {
    setPaused((prev) => {
      const next = !prev;
      if (next) setStage('reveal');
      return next;
    });
  };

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
      <div className="inner-frame" style={{ height: '100%', overflow: 'hidden', position: 'relative' }}>
        {/* Full-bleed overhead sizzling grill visual fading up from darkness */}
        <motion.img
          src="/images/hero-grill.jpg"
          alt="Dera Khyber Columbus overhead sizzling charcoal BBQ grill with kebabs and chutneys"
          fetchPriority="high"
          decoding="async"
          className={`hero-bg-motion ${paused ? 'is-paused' : ''}`}
          initial={{ opacity: 0.14, scale: 1.05 }}
          animate={{
            opacity: stage === 'ring' ? 0.24 : 0.84,
            filter: stage === 'ring' ? 'brightness(0.42) contrast(1.25)' : 'brightness(0.82) contrast(1.08)',
          }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />

        {/* Intro Thin Gold Ring Drawing Over the Center Grill */}
        <AnimatePresence>
          {stage === 'ring' && (
            <motion.svg
              key="intro-ring"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.12 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              viewBox="0 0 240 240"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'clamp(190px, 24vw, 310px)',
                height: 'clamp(190px, 24vw, 310px)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            >
              <motion.circle
                cx="120"
                cy="120"
                r="104"
                fill="none"
                stroke="#b67f30"
                strokeWidth="1.2"
                strokeDasharray="660"
                initial={{ strokeDashoffset: 660 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Warm Ember Pulse & Vignette */}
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
              stage === 'grill'
                ? 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.48) 100%)'
                : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.68) 100%)',
            transition: 'background 1.2s ease',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle Rising Charcoal Smoke Wisps */}
        {!paused && (
          <>
            <div className="smoke-wisp" style={{ width: '180px', height: '180px', left: '44%', top: '48%', animationDelay: '0s' }} />
            <div className="smoke-wisp" style={{ width: '240px', height: '240px', left: '52%', top: '54%', animationDelay: '2.8s' }} />
            <div className="smoke-wisp" style={{ width: '170px', height: '170px', left: '37%', top: '56%', animationDelay: '5.5s' }} />
          </>
        )}

        {/* Centerpiece Luminous Wordmark Lockup (Reveals & Gracefully Dissolves like COTE) */}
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
            pointerEvents: 'none',
          }}
        >
          <AnimatePresence>
            {stage === 'reveal' && (
              <motion.div
                key="hero-lockup"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(4px)' }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.05rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'clamp(0.6rem, 2vw, 1.7rem)',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="hero-wordmark-text">DERA</span>
                  <KhyberEmblem size={96} color="#b67f30" filled animated className="hero-center-emblem" />
                  <span className="hero-wordmark-text">KHYBER</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginTop: '0.15rem',
                    paddingTop: '0.65rem',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d29d4b', boxShadow: '0 0 10px #b67f30' }} />
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(0.84rem, 1.3vw, 1.18rem)',
                      letterSpacing: '0.26em',
                      textTransform: 'uppercase',
                      color: '#efe8db',
                      textShadow: '0 2px 18px rgba(0,0,0,0.92)',
                    }}
                  >
                    Columbus, OH · Pakistani &amp; Indian Cuisine
                  </span>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d29d4b', boxShadow: '0 0 10px #b67f30' }} />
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
                    marginTop: '-0.25rem',
                    pointerEvents: 'auto',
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
            )}
          </AnimatePresence>
        </div>

        {/* Subtle bottom-left location chip once grill takes center stage */}
        <AnimatePresence>
          {stage === 'grill' && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
              onClick={() => setStage('reveal')}
              style={{
                position: 'absolute',
                left: '1.8rem',
                bottom: '1.8rem',
                zIndex: 6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.5rem 1rem',
                background: 'rgba(0,0,0,0.62)',
                border: '1px solid rgba(182,127,48,0.65)',
                color: '#efe8db',
                fontSize: '0.76rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
              className="hero-replay-badge"
            >
              <KhyberEmblem size={20} color="#b67f30" bgColor="#000" />
              <span>Dera Khyber · Columbus, OH</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Bottom-Right Filled Gold Pause/Play Control matching COTE video */}
        <button
          type="button"
          onClick={handleTogglePause}
          aria-label={paused ? 'Play grill ambiance animation' : 'Pause grill ambiance animation'}
          className="hero-pause-btn"
          style={{
            position: 'absolute',
            right: '1.8rem',
            bottom: '1.8rem',
            zIndex: 6,
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid #d29d4b',
            background: '#b67f30',
            boxShadow: '0 0 22px rgba(182, 127, 48, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            transition: 'transform 0.25s ease, background 0.25s ease',
          }}
        >
          {paused ? <Play size={16} fill="#fff" /> : <Pause size={16} fill="#fff" />}
        </button>
      </div>

      <style>{`
        .hero-wordmark-text {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: clamp(3rem, 7.6vw, 6.9rem);
          line-height: 0.92;
          letter-spacing: 0.12em;
          color: #efe8db;
          -webkit-text-stroke: 1.5px #b67f30;
          filter: drop-shadow(0 0 22px rgba(182, 127, 48, 0.48)) drop-shadow(0 12px 32px rgba(0, 0, 0, 0.85));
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
          .hero-replay-badge {
            bottom: 4.5rem !important;
            left: 1rem !important;
            font-size: 0.66rem !important;
          }
        }
      `}</style>
    </section>
  );
};
