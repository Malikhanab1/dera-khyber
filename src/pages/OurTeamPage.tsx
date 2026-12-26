import React, { useState } from 'react';
import { TEAM_MEMBERS } from '../data/siteData';

const REGIONS = ['FULL TEAM', 'Leadership', 'Kitchen', 'Tandoor & BBQ', 'Hospitality'];

export const OurTeamPage: React.FC = () => {
  const [region, setRegion] = useState('FULL TEAM');
  const founder = TEAM_MEMBERS[0];
  const rest = TEAM_MEMBERS.slice(1).filter((m) => region === 'FULL TEAM' || m.region === region);

  return (
    <div style={{ background: '#000', padding: '5rem 0 6.5rem' }}>
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)', margin: '0 0 1.6rem', fontWeight: 400 }}>
            Our Team
          </h1>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            aria-label="Filter team by region"
            style={{
              background: '#000',
              color: 'var(--text-cream)',
              border: '1px solid var(--gold)',
              padding: '0.78rem 1.8rem',
              fontFamily: 'var(--font-display)',
              fontSize: '0.84rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Featured Founder Card */}
        {(region === 'FULL TEAM' || region === 'Executive') && (
          <div className="founder-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', border: '1px solid var(--gold)', marginBottom: '4rem', background: '#070605' }}>
            <img loading="lazy" decoding="async" src={founder.image} alt={founder.name} style={{ width: '100%', height: '420px', objectFit: 'cover' }} />
            <div style={{ padding: '3.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                {founder.role}
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', margin: '0.5rem 0 1.2rem', fontWeight: 400 }}>
                {founder.name}
              </h2>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', lineHeight: 1.62, color: 'var(--text-cream-muted)', margin: 0 }}>
                {founder.bio}
              </p>
            </div>
          </div>
        )}

        <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.6rem' }}>
          {rest.map((member) => (
            <article key={member.id} style={{ border: '1px solid rgba(182,127,48,0.45)', background: '#070605', overflow: 'hidden' }}>
              <img loading="lazy" decoding="async" src={member.image} alt={member.name} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
              <div style={{ padding: '1.75rem' }}>
                <span style={{ fontSize: '0.74rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                  {member.region} · {member.role}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '0.45rem 0 0.7rem', fontWeight: 400 }}>
                  {member.name}
                </h3>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', color: 'var(--text-cream-muted)', lineHeight: 1.5, margin: 0 }}>
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .founder-card, .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
