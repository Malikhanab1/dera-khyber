import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATS_NEW_ITEMS } from '../data/siteData';

const CATEGORIES = ['ALL EVENTS', 'Menus', 'Events', 'Milestones', 'Holidays'];
const CITIES = ['ALL LOCATIONS', 'Islamabad', 'Lahore', 'Peshawar', 'Karachi', 'Dubai'];

export const WhatsNewPage: React.FC = () => {
  const [catFilter, setCatFilter] = useState('ALL EVENTS');
  const [locFilter, setLocFilter] = useState('ALL LOCATIONS');

  const filtered = WHATS_NEW_ITEMS.filter((item) => {
    const matchCat = catFilter === 'ALL EVENTS' || item.category === catFilter;
    const matchLoc = locFilter === 'ALL LOCATIONS' || item.location === locFilter || item.location === 'All Locations';
    return matchCat && matchLoc;
  });

  return (
    <div style={{ background: '#000', padding: '5rem 0 6.5rem' }}>
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', margin: '0 0 1.8rem', fontWeight: 400 }}>
            What&apos;s New
          </h1>

          {/* Gold-bordered Filter Dropdowns */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              aria-label="Filter by event category"
              style={{
                background: '#000',
                color: 'var(--text-cream)',
                border: '1px solid var(--gold)',
                padding: '0.78rem 1.6rem',
                fontFamily: 'var(--font-display)',
                fontSize: '0.84rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={locFilter}
              onChange={(e) => setLocFilter(e.target.value)}
              aria-label="Filter by location"
              style={{
                background: '#000',
                color: 'var(--text-cream)',
                border: '1px solid var(--gold)',
                padding: '0.78rem 1.6rem',
                fontFamily: 'var(--font-display)',
                fontSize: '0.84rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="wn-dir-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.65rem' }}>
          {filtered.map((item) => (
            <article key={item.id} style={{ background: 'var(--bg-cream)', color: '#141210', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid rgba(182,127,48,0.4)' }}>
              <img src={item.image} alt={item.title} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
              <div style={{ padding: '1.8rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'center', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#825711' }}>
                    {item.location} · {item.date}
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', margin: '0.45rem 0 0.65rem', color: '#000', fontWeight: 400 }}>
                    {item.title}
                  </h2>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', color: '#332c22', margin: 0 }}>{item.excerpt}</p>
                </div>
                <Link to={item.link} className="btn-ochre" style={{ width: '100%' }}>
                  {item.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .wn-dir-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .wn-dir-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
