import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KhyberEmblem } from '../Ornaments';

/**
 * Tall editorial parallax collage ("A feast for all your senses")
 * where oversized cream display typography floats over drifting food imagery
 * and quoted triple rosette seals — recreating COTE's signature scroll theater.
 */
export const FeastParallaxSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [120, -140]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [190, -180]);
  const lowerLeftY = useTransform(scrollYProgress, [0, 1], [220, -120]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      ref={containerRef}
      className="stroke-full"
      style={{
        position: 'relative',
        background: '#000',
        minHeight: '1520px',
        overflow: 'clip',
      }}
    >
      <div
        className="inner-frame"
        style={{
          position: 'relative',
          minHeight: '1520px',
          padding: '6rem 3rem',
        }}
      >
        {/* Sticky Oversized Editorial Headline */}
        <div
          style={{
            position: 'sticky',
            top: '28vh',
            zIndex: 5,
            textAlign: 'center',
            pointerEvents: 'none',
            padding: '2rem 0',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.2rem, 7.2vw, 6.4rem)',
              lineHeight: 1.03,
              color: 'var(--text-cream)',
              margin: '0 auto',
              maxWidth: '940px',
              fontWeight: 400,
              textShadow: '0 14px 48px rgba(0, 0, 0, 0.88)',
            }}
          >
            A feast for all your senses
          </h1>

          {/* Quoted Triple Emblem Stamp */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.85rem',
              marginTop: '2.2rem',
              fontFamily: 'var(--font-serif)',
              fontSize: '2.4rem',
              color: 'var(--gold)',
            }}
          >
            <span>&ldquo;</span>
            <KhyberEmblem size={38} color="#b67f30" bgColor="#000" />
            <KhyberEmblem size={38} color="#b67f30" bgColor="#000" />
            <KhyberEmblem size={38} color="#b67f30" bgColor="#000" />
            <span>&rdquo;</span>
          </div>
        </div>

        {/* Floating Staggered Photography Cards */}
        <motion.figure
          style={{
            y: leftCardY,
            position: 'absolute',
            top: '14%',
            left: '6%',
            width: 'clamp(200px, 24vw, 350px)',
            margin: 0,
            zIndex: 2,
            border: '1px solid rgba(182,127,48,0.45)',
          }}
        >
          <img
            decoding="async"
            src="/images/feast-left.jpg"
            alt="Spiced appetizers and chapli kebabs under neon ambient light"
            style={{ width: '100%', aspectRatio: '3 / 4', objectFit: 'cover' }}
          />
        </motion.figure>

        <motion.figure
          style={{
            y: rightCardY,
            position: 'absolute',
            top: '28%',
            right: '6%',
            width: 'clamp(220px, 26vw, 380px)',
            margin: 0,
            zIndex: 2,
            border: '1px solid rgba(182,127,48,0.45)',
          }}
        >
          <img
            decoding="async"
            src="/images/feast-tongs.jpg"
            alt="Brass tongs turning marbled prime steak over glowing embers"
            style={{ width: '100%', aspectRatio: '3 / 4', objectFit: 'cover' }}
          />
        </motion.figure>

        <motion.figure
          style={{
            y: lowerLeftY,
            position: 'absolute',
            bottom: '12%',
            left: '14%',
            width: 'clamp(210px, 25vw, 360px)',
            margin: 0,
            zIndex: 2,
            border: '1px solid rgba(182,127,48,0.45)',
          }}
        >
          <img
            decoding="async"
            src="/images/feast-martini.jpg"
            alt="Golden saffron dirty martini pouring into chilled crystal coupe"
            style={{ width: '100%', aspectRatio: '3 / 4', objectFit: 'cover' }}
          />
        </motion.figure>

        {/* Decorative Stylized City Badge */}
        <motion.div
          style={{
            rotate: badgeRotate,
            position: 'absolute',
            bottom: '18%',
            right: '14%',
            zIndex: 6,
            border: '1px solid var(--gold)',
            padding: '0.85rem 1.8rem',
            background: 'rgba(0,0,0,0.88)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.7rem',
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--gold-light)',
            }}
          >
            Est. Heritage
          </span>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              letterSpacing: '0.16em',
              color: 'var(--text-cream)',
              marginTop: '0.2rem',
            }}
          >
            PESHAWAR · COLUMBUS OH
          </span>
        </motion.div>
      </div>
    </section>
  );
};
