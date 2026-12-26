import React, { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS } from '../../data/siteData';
import { DottedEmblemDivider } from '../Ornaments';

const LocationMap = lazy(() => import('../LocationMap').then((m) => ({ default: m.LocationMap })));

interface VisitUsSectionProps {
  onOpenReserve?: (slug: string) => void;
}

export const VisitUsSection: React.FC<VisitUsSectionProps> = ({ onOpenReserve }) => {
  const [selectedSlug, setSelectedSlug] = useState('columbus');
  const activeLoc = LOCATIONS.find((l) => l.slug === selectedSlug) || LOCATIONS[0];

  return (
    <section className="stroke-full" style={{ background: '#000' }}>
      <div
        className="inner-frame visit-us-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '720px',
        }}
      >
        {/* Left: Custom Black & Gold Vector Map */}
        <div
          style={{
            borderRight: '1px solid var(--gold)',
            minHeight: '480px',
          }}
          className="visit-us-map-col"
        >
          <Suspense fallback={<div style={{ width: '100%', height: '100%', minHeight: '460px', background: '#050504' }} />}>
            <LocationMap
              locationName={activeLoc.shortName}
              streetLabelA={activeLoc.streetLabelA}
              streetLabelB={activeLoc.streetLabelB}
              landmark={activeLoc.landmark}
              accentColor={activeLoc.accentHex}
              pinX={activeLoc.pinX}
              pinY={activeLoc.pinY}
            />
          </Suspense>
        </div>

        {/* Right: Interactive Location Tabs & Details */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4.5rem clamp(1.8rem, 4.5vw, 4.5rem)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 3.6vw, 3.3rem)',
              color: 'var(--text-cream)',
              margin: '0 0 2rem',
              fontWeight: 400,
            }}
          >
            Visit Us
          </h2>

          {/* Location Pill Selector */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.6rem',
              marginBottom: '2.2rem',
              maxWidth: '520px',
            }}
          >
            {LOCATIONS.map((loc) => {
              const isActive = loc.slug === activeLoc.slug;
              return (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => setSelectedSlug(loc.slug)}
                  style={{
                    padding: '0.52rem 1.05rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    border: `1px solid ${isActive ? loc.accentHex : 'var(--gold)'}`,
                    background: isActive ? loc.accentHex : 'transparent',
                    color: '#efe8db',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {loc.shortName}
                </button>
              );
            })}
          </div>

          <DottedEmblemDivider color="var(--gold)" emblemSize={34} />

          {/* Active Location Information */}
          <div style={{ margin: '2rem 0 2.4rem', maxWidth: '460px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
                color: 'var(--text-cream)',
                margin: '0 0 0.45rem',
                fontWeight: 400,
              }}
            >
              {activeLoc.displayName}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.12rem',
                color: 'var(--gold-light)',
                margin: '0 0 1.35rem',
              }}
            >
              {activeLoc.address}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1.35rem' }}>
              {activeLoc.hours.map((h) => (
                <div key={h.label} style={{ fontFamily: 'var(--font-serif)', fontSize: '1.04rem', color: 'var(--text-cream)' }}>
                  <span style={{ color: 'var(--text-cream-muted)', marginRight: '0.5rem' }}>{h.label}:</span>
                  {h.time}
                </div>
              ))}
            </div>

            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--text-cream-muted)', lineHeight: 1.6 }}>
              <div>Call: <a href={`tel:${activeLoc.phone.replace(/\D/g, '')}`} style={{ color: 'var(--text-cream)', textDecoration: 'underline', textDecorationColor: 'rgba(182,127,48,0.6)' }}>{activeLoc.phone}</a></div>
              <div>Catering &amp; Email: <a href={`mailto:${activeLoc.email}`} style={{ color: 'var(--text-cream)', textDecoration: 'underline', textDecorationColor: 'rgba(182,127,48,0.5)' }}>{activeLoc.email}</a></div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/reservations" className="btn-cream">
              Make a Reservation
            </Link>
            <button
              type="button"
              onClick={() => onOpenReserve?.(activeLoc.slug)}
              className="btn-gold-outline"
            >
              Quick Reserve
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 991px) {
          .visit-us-grid {
            grid-template-columns: 1fr !important;
          }
          .visit-us-map-col {
            border-right: none !important;
            border-bottom: 1px solid var(--gold);
            min-height: 360px !important;
          }
        }
      `}</style>
    </section>
  );
};
