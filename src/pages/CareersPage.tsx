import React, { useState } from 'react';
import { Check } from 'lucide-react';

const OPEN_ROLES = [
  { role: 'Tandoor & Naan Chef', city: 'Columbus, OH · 43228', type: 'Full-Time' },
  { role: 'BBQ & Grill Cook (Seekh / Chapli)', city: 'Columbus, OH · 43228', type: 'Full-Time' },
  { role: 'Curry & Karahi Line Cook', city: 'Columbus, OH · 43228', type: 'Full-Time' },
  { role: 'Server & Guest Host', city: 'Columbus, OH · 43228', type: 'Part-Time / Full-Time' },
  { role: 'Catering Prep Assistant', city: 'Columbus, OH · 43228', type: 'Part-Time' },
];

export const CareersPage: React.FC = () => {
  const [applied, setApplied] = useState<string | null>(null);

  return (
    <div style={{ background: '#000', paddingBottom: '6rem' }}>
      <section className="stroke-full" style={{ padding: '5.5rem 0', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2rem' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
            Join Our Family
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 5vw, 4.4rem)', margin: '0.6rem 0 1.2rem', fontWeight: 400 }}>
            Become a Master of the Hearth
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', color: 'var(--text-cream-muted)', maxWidth: '680px', margin: '0 auto 3rem' }}>
            We hire character, curiosity, and devotion to hospitality first. Everything else around the fire can be taught.
          </p>
          <img loading="lazy" decoding="async" src="/images/careers-team.jpg"
            alt="Dera Khyber Team"
            style={{ maxWidth: '900px', width: '100%', maxHeight: '460px', objectFit: 'cover', margin: '0 auto', border: '1px solid var(--gold)' }}
          />
        </div>
      </section>

      <div className="inner-frame" style={{ padding: '4.5rem 3rem 0', maxWidth: '960px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', textAlign: 'center', margin: '0 0 2.5rem', fontWeight: 400 }}>
          Open Positions
        </h2>
        <div style={{ borderTop: '1px solid var(--gold)' }}>
          {OPEN_ROLES.map((item) => {
            const isApplied = applied === item.role;
            return (
              <div
                key={item.role}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.5rem 0.5rem',
                  borderBottom: '1px solid rgba(182,127,48,0.35)',
                }}
              >
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', margin: '0 0 0.25rem', fontWeight: 400 }}>{item.role}</h3>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--gold-light)' }}>
                    {item.city} · {item.type}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setApplied(item.role)}
                  className={isApplied ? 'btn-ochre' : 'btn-cream'}
                  style={{ minWidth: '150px' }}
                >
                  {isApplied ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Check size={16} /> Interest Sent
                    </span>
                  ) : (
                    'Apply Now'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
