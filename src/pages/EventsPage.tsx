import React from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS } from '../data/siteData';

export const EventsPage: React.FC = () => {
  return (
    <div style={{ background: '#000' }}>
      <section
        className="stroke-full"
        style={{
          position: 'relative',
          minHeight: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          className="inner-frame"
          style={{
            position: 'relative',
            width: '100%',
            minHeight: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '5rem 2rem',
          }}
        >
          <img
            src="/images/private-dining.jpg"
            alt="Private Dining at Dera Khyber"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.38)' }}
          />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '760px' }}>
            <span style={{ fontSize: '0.82rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
              Group Dining &amp; Private Events
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', margin: '0.8rem 0 1.2rem', fontWeight: 400 }}>
              Elevate Your Celebration at Dera Khyber
            </h1>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', color: 'var(--text-cream-muted)', margin: '0 auto 2.2rem', maxWidth: '600px' }}>
              Curated multi-course charcoal feasts, private vaults, and effortless hospitality for intimate milestones or full buyouts.
            </p>
            <Link to="/menus/columbus" className="btn-cream">
              Explore Event Menus
            </Link>
          </div>
        </div>
      </section>

      {LOCATIONS.map((loc) => (
        <section key={loc.slug} className="stroke-full" style={{ padding: '4.5rem 0' }}>
          <div className="inner-frame" style={{ padding: '0 3rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '2.2rem' }}>
              <div>
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: loc.accentHex === '#1e4d2e' ? '#58a871' : loc.accentHex }}>
                  {loc.neighborhood}
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 3vw, 2.7rem)', margin: '0.35rem 0', fontWeight: 400 }}>
                  {loc.displayName}
                </h2>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: 'var(--text-cream-muted)', margin: 0 }}>
                  {loc.capacitySummary}
                </p>
              </div>
              <Link to={`/locations/${loc.slug}`} className="btn-gold-outline">
                Book An Event Now
              </Link>
            </div>

            <div className="events-room-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.35rem' }}>
              {loc.eventRooms.map((room) => (
                <div key={room.name} style={{ border: '1px solid rgba(182,127,48,0.45)', background: '#070605', overflow: 'hidden' }}>
                  <img loading="lazy" decoding="async" src={room.image} alt={room.name} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
                  <div style={{ padding: '1.4rem' }}>
                    <div style={{ fontSize: '0.76rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '0.35rem' }}>
                      {room.guests}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: '0 0 0.45rem', fontWeight: 400 }}>{room.name}</h3>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--text-cream-muted)', margin: 0 }}>{room.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <style>{`
        @media (max-width: 900px) {
          .events-room-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
