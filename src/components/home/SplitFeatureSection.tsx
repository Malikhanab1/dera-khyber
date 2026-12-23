import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface SplitFeatureProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  buttons: { label: string; to: string }[];
}

export const SplitFeatureSection: React.FC<SplitFeatureProps> = ({
  title,
  description,
  image,
  imageAlt,
  reverse = false,
  buttons,
}) => {
  return (
    <section className="stroke-full" style={{ background: '#000' }}>
      <div
        className="inner-frame split-feature-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '620px',
        }}
      >
        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            order: reverse ? 2 : 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '4.5rem clamp(2rem, 5vw, 5.5rem)',
            borderRight: reverse ? 'none' : '1px solid var(--gold)',
            borderLeft: reverse ? '1px solid var(--gold)' : 'none',
          }}
          className="split-feature-text"
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)',
              color: 'var(--text-cream)',
              margin: '0 0 1.4rem',
              fontWeight: 400,
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.06rem, 1.25vw, 1.26rem)',
              lineHeight: 1.62,
              maxWidth: '470px',
              color: 'rgba(239,232,219,0.86)',
              margin: '0 0 2.4rem',
            }}
          >
            {description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {buttons.map((btn) => (
              <Link key={btn.label} to={btn.to} className="btn-cream">
                {btn.label}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Image Column */}
        <div
          style={{
            order: reverse ? 1 : 2,
            position: 'relative',
            overflow: 'hidden',
            minHeight: '420px',
            background: '#0e0c0a',
          }}
        >
          <motion.img
            src={image}
            alt={imageAlt}
            initial={{ scale: 1.07 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .split-feature-grid {
            grid-template-columns: 1fr !important;
          }
          .split-feature-text {
            order: 2 !important;
            border-left: none !important;
            border-right: none !important;
            border-top: 1px solid var(--gold);
          }
        }
      `}</style>
    </section>
  );
};
