import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LOCATIONS } from '../../data/siteData';
import { CornerFretwork } from '../Ornaments';

/**
 * Flush architectural location grid:
 * shared crisp 1px gold borders, intricate 4-corner geometric fretwork lattice,
 * and smooth luminous gradient rising on hover with vertical title glide.
 */
export const LocationsGridSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      className="stroke-full"
      style={{
        background: '#000000',
        padding: '0',
      }}
    >
      <div className="inner-frame">
        <div
          className="locations-tile-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0px',
          }}
        >
          {LOCATIONS.map((loc, idx) => {
            const isHovered = hoveredId === loc.id;
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                style={{
                  borderRight: idx < LOCATIONS.length - 1 ? '1px solid var(--gold)' : 'none',
                }}
                className="loc-tile-cell"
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
                    minHeight: '176px',
                    padding: '1.8rem 1.2rem',
                    background: '#000',
                    textAlign: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {/* Luminous rising gradient border glow matching frame_17.jpg */}
                  <div
                    className={`loc-gradient-${loc.accent}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Subtle inner illuminated frame when hovered */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10px',
                      border: '1px solid rgba(182, 127, 48, 0.35)',
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.38s ease',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* 4 Authentic Geometric Corner Fretwork Motifs */}
                  <div style={{ position: 'absolute', top: 0, left: 0 }}>
                    <CornerFretwork position="tl" size={26} color={isHovered ? 'var(--gold-bright)' : 'var(--gold)'} />
                  </div>
                  <div style={{ position: 'absolute', top: 0, right: 0 }}>
                    <CornerFretwork position="tr" size={26} color={isHovered ? 'var(--gold-bright)' : 'var(--gold)'} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
                    <CornerFretwork position="bl" size={26} color={isHovered ? 'var(--gold-bright)' : 'var(--gold)'} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
                    <CornerFretwork position="br" size={26} color={isHovered ? 'var(--gold-bright)' : 'var(--gold)'} />
                  </div>

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.08rem, 1.48vw, 1.42rem)',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--text-cream)',
                      transform: isHovered ? 'translate3d(0, -0.55rem, 0) scale(0.92)' : 'translate3d(0, 0.35rem, 0) scale(1)',
                      transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {loc.displayName}
                  </span>

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontFamily: 'var(--font-serif)',
                      fontSize: '0.96rem',
                      color: 'var(--text-cream)',
                      opacity: isHovered ? 0.94 : 0,
                      transform: isHovered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 0.55rem, 0)',
                      transition: 'opacity 0.38s ease, transform 0.38s ease',
                      marginTop: '0.18rem',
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
        @media (max-width: 1024px) {
          .locations-tile-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .loc-tile-cell {
            border-bottom: 1px solid var(--gold);
          }
        }
        @media (max-width: 600px) {
          .locations-tile-grid {
            grid-template-columns: 1fr !important;
          }
          .loc-tile-cell {
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
};
