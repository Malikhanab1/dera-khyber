import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KhyberEmblem } from '../Ornaments';

/**
 * Full-bleed sticky parallax reveal:
 * Starts on pure obsidian black with oversized 2-line display typography
 * ("A feast for all / your senses"), then as you scroll, a luminous overhead
 * feast photograph rises seamlessly behind the glowing sticky cream headline.
 */
export const FeastParallaxSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const bgY = useTransform(scrollYProgress, [0, 0.65, 1], ['60%', '0%', '-10%']);
  const bgScale = useTransform(scrollYProgress, [0.1, 0.75, 1], [1.14, 1.02, 1]);
  const bgOpacity = useTransform(scrollYProgress, [0.08, 0.42, 0.92, 1], [0.15, 0.88, 0.92, 0.72]);
  const subOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0, 1]);
  const badgeY = useTransform(scrollYProgress, [0.2, 0.8], [60, -20]);

  return (
    <section
      ref={containerRef}
      className="stroke-full"
      style={{
        position: 'relative',
        background: '#000',
        height: '210vh',
        minHeight: '1320px',
      }}
    >
      <div
        className="inner-frame"
        style={{
          position: 'sticky',
          top: 'var(--nav-height)',
          height: 'calc(100vh - var(--nav-height))',
          minHeight: '560px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Full-Bleed Overhead Feast Photograph Rising Behind the Headline */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            y: bgY,
            scale: bgScale,
            opacity: bgOpacity,
            pointerEvents: 'none',
          }}
        >
          <img
            loading="lazy"
            decoding="async"
            src="/images/experience-hospitality.jpg"
            alt="Overhead Dera Khyber feast table with glowing brass grill and delicacies"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.76) contrast(1.06)' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.62) 100%)',
            }}
          />
        </motion.div>

        {/* Secondary Floating Detail Strip (bottom-left) */}
        <motion.figure
          style={{
            y: badgeY,
            opacity: subOpacity,
            position: 'absolute',
            bottom: '8%',
            left: '5%',
            width: 'clamp(140px, 16vw, 220px)',
            margin: 0,
            border: '1px solid rgba(182,127,48,0.65)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
          className="feast-float-inset"
        >
          <img
            loading="lazy"
            decoding="async"
            src="/images/feast-tongs.jpg"
            alt="Charcoal grilled skewers over embers"
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
          />
        </motion.figure>

        {/* Secondary Floating Detail Strip (top-right) */}
        <motion.figure
          style={{
            y: useTransform(scrollYProgress, [0.15, 0.85], [-40, 30]),
            opacity: subOpacity,
            position: 'absolute',
            top: '9%',
            right: '5%',
            width: 'clamp(140px, 15vw, 210px)',
            margin: 0,
            border: '1px solid rgba(182,127,48,0.65)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
          className="feast-float-inset"
        >
          <img
            loading="lazy"
            decoding="async"
            src="/images/feast-martini.jpg"
            alt="Chilled elixir poured in crystal coupe"
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
          />
        </motion.figure>

        {/* Giant Sticky Two-Line Cream Headline */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            textAlign: 'center',
            padding: '2rem',
            pointerEvents: 'none',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.2rem, 7.6vw, 6.8rem)',
              lineHeight: 1.04,
              color: '#efe8db',
              margin: '0 auto',
              maxWidth: '980px',
              fontWeight: 400,
              textShadow: '0 10px 44px rgba(0, 0, 0, 0.88)',
            }}
          >
            A feast for all
            <br />
            your senses
          </h1>

          {/* Quoted Triple Emblem Stamp */}
          <motion.div
            style={{
              opacity: subOpacity,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.85rem',
              marginTop: '2.2rem',
              fontFamily: 'var(--font-serif)',
              fontSize: '2.4rem',
              color: 'var(--gold-bright)',
              filter: 'drop-shadow(0 0 14px rgba(182,127,48,0.5))',
            }}
          >
            <span>&ldquo;</span>
            <KhyberEmblem size={40} color="var(--gold-light)" bgColor="#000" />
            <KhyberEmblem size={40} color="var(--gold-light)" bgColor="#000" />
            <KhyberEmblem size={40} color="var(--gold-light)" bgColor="#000" />
            <span>&rdquo;</span>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .feast-float-inset {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
