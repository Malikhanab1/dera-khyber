import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KhyberEmblem, CornerFretwork } from './Ornaments';

/**
 * Cinema-grade architectural opening preloader:
 * - Double obsidian curtains framed with delicate gold fretwork & breathing ember seam
 * - Rosette crest blooms with warm brass halo + English & Urdu brand lockup
 * - Thin golden progress hairline completes synced with fast image/font warm-up
 * - Panels glide apart gracefully to unveil the sizzling charcoal grill hero
 * Plays once per session and respects prefers-reduced-motion.
 */
export const OpeningCurtain: React.FC = () => {
  const [phase, setPhase] = useState<'loading' | 'parting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return sessionStorage.getItem('dk_intro_seen') ? 'done' : 'loading';
  });

  useEffect(() => {
    if (phase === 'done') return;

    sessionStorage.setItem('dk_intro_seen', '1');
    document.body.style.overflow = 'hidden';

    // Pre-warm hero image cleanly alongside the opening beat
    const img = new Image();
    img.src = '/images/hero-grill.jpg';

    const t1 = setTimeout(() => setPhase('parting'), 1550);
    const t2 = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, 2550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          pointerEvents: phase === 'parting' ? 'none' : 'auto',
          overflow: 'hidden',
        }}
      >
        {/* Left Heavy Architectural Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'parting' ? '-102%' : '0%' }}
          transition={{ duration: 0.98, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '50.2%',
            background: 'radial-gradient(circle at 100% 50%, #3d0c13 0%, #140507 52%, #050203 100%)',
            borderRight: '1px solid rgba(210,157,75,0.85)',
            boxShadow: 'inset -1px 0 30px rgba(182,127,48,0.18)',
            willChange: 'transform',
          }}
        >
          <div style={{ position: 'absolute', top: '20px', left: '20px', opacity: 0.65 }}>
            <CornerFretwork position="tl" size={44} color="#b67f30" />
          </div>
          <div style={{ position: 'absolute', bottom: '20px', left: '20px', opacity: 0.65 }}>
            <CornerFretwork position="bl" size={44} color="#b67f30" />
          </div>
        </motion.div>

        {/* Right Heavy Architectural Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'parting' ? '102%' : '0%' }}
          transition={{ duration: 0.98, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: '50.2%',
            background: 'radial-gradient(circle at 0% 50%, #3d0c13 0%, #140507 52%, #050203 100%)',
            borderLeft: '1px solid rgba(210,157,75,0.85)',
            boxShadow: 'inset 1px 0 30px rgba(182,127,48,0.18)',
            willChange: 'transform',
          }}
        >
          <div style={{ position: 'absolute', top: '20px', right: '20px', opacity: 0.65 }}>
            <CornerFretwork position="tr" size={44} color="#b67f30" />
          </div>
          <div style={{ position: 'absolute', bottom: '20px', right: '20px', opacity: 0.65 }}>
            <CornerFretwork position="br" size={44} color="#b67f30" />
          </div>
        </motion.div>

        {/* Breathing Gold Ember Aura Along Center Seam */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0.2 }}
          animate={{
            opacity: phase === 'parting' ? 0 : [0.35, 0.85, 0.55],
            scaleY: 1,
          }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: '120px',
            transform: 'translateX(-50%)',
            background: 'radial-gradient(ellipse at center, rgba(210,157,75,0.22) 0%, transparent 72%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Center Blooming Rosette Crest & Editorial Wordmark */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: phase === 'parting' ? 0 : 1,
            scale: phase === 'parting' ? 1.1 : 1,
            filter: phase === 'parting' ? 'blur(5px)' : 'blur(0px)',
          }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.15rem',
            zIndex: 4,
          }}
        >
          <motion.div
            initial={{ scale: 0.82, rotate: -14 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter: 'drop-shadow(0 0 34px rgba(210,157,75,0.6))',
              borderRadius: '50%',
              padding: '6px',
              background: 'radial-gradient(circle, rgba(182,127,48,0.18) 0%, transparent 72%)',
            }}
          >
            <KhyberEmblem size={96} color="#e0b363" bgColor="#000000" animated />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            style={{ textAlign: 'center' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.6rem, 3.4vw, 2.45rem)',
                letterSpacing: '0.38em',
                color: '#efe8db',
                paddingLeft: '0.38em',
                textShadow: '0 0 24px rgba(210,157,75,0.42)',
              }}
            >
              DERA KHYBER
            </div>

            <div
              dir="rtl"
              lang="ur"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.18rem',
                color: '#d29d4b',
                marginTop: '0.28rem',
                opacity: 0.9,
              }}
            >
              درہ خیبر ریسٹورنٹ
            </div>

            {/* Thin Golden Progress Hairline */}
            <div
              style={{
                height: '1px',
                background: 'rgba(182,127,48,0.22)',
                margin: '0.85rem auto 0.65rem',
                width: '210px',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: '100%',
                  width: '100%',
                  transformOrigin: '0% 50%',
                  background: 'linear-gradient(90deg, #8c621c, #f1d08a, #b67f30)',
                  boxShadow: '0 0 10px rgba(241,208,138,0.8)',
                }}
              />
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'rgba(239,232,219,0.82)',
              }}
            >
              A taste of tradition, made royal · Columbus, OH
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
