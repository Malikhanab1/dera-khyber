import React from 'react';
import { motion } from 'framer-motion';
import { MiniCornerFret } from '../Ornaments';

export const AboutMantraSection: React.FC = () => {
  return (
    <section
      className="stroke-full"
      style={{
        background: '#000000',
        padding: '6.5rem 0 7rem',
        textAlign: 'center',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 2.5rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.85rem, 3.35vw, 3.1rem)',
            lineHeight: 1.24,
            maxWidth: '940px',
            margin: '0 auto 4rem',
            color: 'var(--text-cream)',
            fontWeight: 400,
          }}
        >
          Dera Khyber is the region&apos;s premier dry-aged Charcoal Steakhouse and a celebrated temple of Pashtun fire hospitality.*
        </motion.h2>

        {/* Mantra Callout Box with Label Breaking Top Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            maxWidth: '470px',
            margin: '0 auto 3.8rem',
            border: '1px solid #35704a',
            padding: '2.6rem 2rem 2.2rem',
            background: '#030503',
          }}
        >
          <MiniCornerFret position="tl" color="#b67f30" />
          <MiniCornerFret position="tr" color="#b67f30" />
          <MiniCornerFret position="bl" color="#b67f30" />
          <MiniCornerFret position="br" color="#b67f30" />

          <span
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: '#000',
              padding: '0 1.25rem',
              whiteSpace: 'nowrap',
              fontFamily: 'var(--font-display)',
              fontSize: '0.96rem',
              letterSpacing: '0.06em',
              color: 'var(--text-cream)',
            }}
          >
            Our mantra is simple
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(0.6rem, 1.8vw, 1.2rem)',
              fontSize: 'clamp(1.65rem, 2.8vw, 2.4rem)',
            }}
          >
            <span title="Prime dry-aged cuts">🥩</span>
            <span style={{ color: 'var(--gold)', fontSize: '1.3rem' }}>+</span>
            <span title="Live cedar charcoal">🔥</span>
            <span style={{ color: 'var(--gold)', fontSize: '1.3rem' }}>+</span>
            <span title="Elixirs & Kashmiri chai">🫖</span>
            <span style={{ color: 'var(--gold)', fontSize: '1.3rem' }}>=</span>
            <span title="Joyful hospitality">😊</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.08rem, 1.35vw, 1.32rem)',
            lineHeight: 1.65,
            maxWidth: '720px',
            margin: '0 auto 1.6rem',
            color: 'rgba(239, 232, 219, 0.88)',
          }}
        >
          Dera Khyber marries the ancient conviviality of Khyber hearth dining — sizzling prime cuts, blistering tandoori bread, and vibrant pomegranate chutneys — with the refined precision, wine-cellar ritual, and electric warmth of a modern classic steakhouse.
        </motion.p>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '0.92rem',
            color: 'var(--text-cream-muted)',
            margin: 0,
          }}
        >
          *Recognized among Asia&apos;s 101 Best Charcoal &amp; Steak Restaurants
        </p>
      </div>
    </section>
  );
};
