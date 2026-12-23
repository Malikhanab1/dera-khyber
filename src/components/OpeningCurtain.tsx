import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KhyberEmblem } from './Ornaments';

/**
 * Cinema-grade first-visit opening curtain:
 * 1. Obsidian double-curtain with glowing gold center seam
 * 2. Rosette crest strokes itself open with Urdu & English wordmark shimmer
 * 3. Architectural left/right gold-rimmed panels smoothly glide apart to reveal the site
 * Plays once per browser session (and never blocks users with reduced motion).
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

    const t1 = setTimeout(() => setPhase('parting'), 1450);
    const t2 = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, 2350);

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
        {/* Left Architectural Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'parting' ? '-100%' : '0%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '50%',
            background: 'radial-gradient(circle at 100% 50%, #141008 0%, #000000 72%)',
            borderRight: '1px solid #b67f30',
            boxShadow: 'inset -1px 0 0 rgba(224,179,99,0.25)',
          }}
        />

        {/* Right Architectural Curtain Panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: phase === 'parting' ? '100%' : '0%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: '50%',
            background: 'radial-gradient(circle at 0% 50%, #141008 0%, #000000 72%)',
            borderLeft: '1px solid #b67f30',
            boxShadow: 'inset 1px 0 0 rgba(224,179,99,0.25)',
          }}
        />

        {/* Center Rosette Crest & Luminous Greeting */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: phase === 'parting' ? 0 : 1,
            scale: phase === 'parting' ? 1.12 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
          <div style={{ filter: 'drop-shadow(0 0 28px rgba(182,127,48,0.55))' }}>
            <KhyberEmblem size={92} color="#d29d4b" bgColor="#000000" animated />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ textAlign: 'center' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.5rem, 3.2vw, 2.3rem)',
                letterSpacing: '0.36em',
                color: '#efe8db',
                paddingLeft: '0.36em',
                textShadow: '0 0 20px rgba(182,127,48,0.35)',
              }}
            >
              DERA KHYBER
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, #b67f30, transparent)',
                margin: '0.65rem auto',
                width: '210px',
              }}
            />
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#d29d4b',
              }}
            >
              Columbus, Ohio
            </div>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
