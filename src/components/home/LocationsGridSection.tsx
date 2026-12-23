import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LOCATIONS } from '../../data/siteData';
import { MiniCornerFret } from '../Ornaments';

export const LocationsGridSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      className="stroke-full"
      style={{
        background: '#000000',
        padding: '4rem 0',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div
          className="locations-tile-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.15rem',
          }}
        >
          {LOCATIONS.map((loc, idx) => {
            const isHovered = hoveredId === loc.id;
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <Link
                  to={`/locations/${loc.slug}`}
                  onMouseEnter={() => setHoveredId(loc.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(loc.id)}
                  onBlur={() => setHoveredId(null)}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '148px',
                    padding: '1.5rem 1rem',
                    border: '1px solid var(--gold)',
                    background: '#000',
                    textAlign: 'center',
                    overflow: 'hidden',
                    transition: 'border-color 0.4s ease',
                  }}
                >
                  {/* Location-accented gradient glow fading in smoothly on hover */}
                  <div
                    className={`loc-gradient-${loc.accent}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      pointerEvents: 'none',
                    }}
                  />

                  <MiniCornerFret position="tl" color={isHovered ? '#efe8db' : '#b67f30'} />
                  <MiniCornerFret position="tr" color={isHovered ? '#efe8db' : '#b67f30'} />
                  <MiniCornerFret position="bl" color={isHovered ? '#efe8db' : '#b67f30'} />
                  <MiniCornerFret position="br" color={isHovered ? '#efe8db' : '#b67f30'} />

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.05rem, 1.45vw, 1.38rem)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--text-cream)',
                      transform: isHovered ? 'translate3d(0, -0.5rem, 0) scale(0.92)' : 'translate3d(0, 0.35rem, 0) scale(1)',
                      transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {loc.displayName}
                  </span>

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontFamily: 'var(--font-serif)',
                      fontSize: '0.94rem',
                      color: 'var(--text-cream)',
                      opacity: isHovered ? 0.92 : 0,
                      transform: isHovered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 0.5rem, 0)',
                      transition: 'opacity 0.38s ease, transform 0.38s ease',
                      marginTop: '0.15rem',
                    }}
                  >
                    {loc.subtitle}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1180px) {
          .locations-tile-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 680px) {
          .locations-tile-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
