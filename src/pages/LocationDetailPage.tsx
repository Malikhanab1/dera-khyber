import React, { useState, lazy, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LOCATIONS, TEAM_MEMBERS } from '../data/siteData';
import { KhyberEmblem, DottedEmblemDivider } from '../components/Ornaments';
import { NewsletterSection } from '../components/home/NewsletterSection';

const LocationMap = lazy(() => import('../components/LocationMap').then((m) => ({ default: m.LocationMap })));

interface LocationDetailPageProps {
  onOpenReserve: (slug?: string) => void;
}

export const LocationDetailPage: React.FC<LocationDetailPageProps> = ({ onOpenReserve }) => {
  const { slug = 'columbus' } = useParams();
  const loc = LOCATIONS.find((l) => l.slug === slug) || LOCATIONS[0];

  const [spaceIdx, setSpaceIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [teamIdx, setTeamIdx] = useState(0);

  const activeSpace = loc.spaces[spaceIdx] || loc.spaces[0];
  const activeLeader = TEAM_MEMBERS[teamIdx % TEAM_MEMBERS.length];

  return (
    <div style={{ background: '#000' }}>
      {/* Location Hero with Neon Accent Rosette Emblem */}
      <section
        className="stroke-full"
        style={{
          position: 'relative',
          minHeight: '620px',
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
            minHeight: '620px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '5rem 2rem',
            overflow: 'hidden',
          }}
        >
          <img
            src={loc.heroImage}
            alt={loc.displayName}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.45)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 45%, ${loc.accentHex}44 0%, rgba(0,0,0,0.68) 70%)`,
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 4, maxWidth: '720px' }}>
            <div
              style={{
                display: 'inline-flex',
                padding: '8px',
                borderRadius: '50%',
                boxShadow: `0 0 38px ${loc.accentHex}aa`,
                marginBottom: '1.6rem',
                background: '#000',
              }}
            >
              <KhyberEmblem size={64} color={loc.accentHex === '#1e4d2e' ? '#58a871' : loc.accentHex} bgColor="#000" animated />
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                margin: '0 0 0.7rem',
                fontWeight: 400,
              }}
            >
              {loc.displayName}
            </h1>

            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--gold-light)', margin: '0 0 2.2rem' }}>
              {loc.address}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <button type="button" onClick={() => onOpenReserve(loc.slug)} className="btn-cream">
                Make a Reservation
              </button>
              <Link to="/events" className="btn-gold-outline">
                Book an Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Sub-Nav Strip */}
      <div className="stroke-full" style={{ background: '#050403' }}>
        <div
          className="inner-frame"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1.2rem 2.8rem',
            padding: '1.25rem 2rem',
            fontSize: '0.82rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          <Link to={`/menus/${loc.slug}`}>Lunch &amp; Dinner</Link>
          <Link to={`/menus/${loc.slug}`}>Reserve Cellar</Link>
          <Link to={`/menus/${loc.slug}`}>Elixirs &amp; Chai</Link>
          <Link to={`/menus/${loc.slug}`}>Order Online</Link>
        </div>
      </div>

      {/* Editorial Description */}
      <section className="stroke-full" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2.5rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.35rem, 2.3vw, 2rem)',
              lineHeight: 1.42,
              maxWidth: '860px',
              margin: '0 auto',
              color: 'var(--text-cream)',
            }}
          >
            {loc.description}
          </p>
        </div>
      </section>

      {/* THE SPACE Interactive 3-Tab Showcase */}
      <section className="stroke-full" style={{ padding: '5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', textAlign: 'center', margin: '0 0 2.5rem', fontWeight: 400 }}>
            The Space
          </h2>

          <div
            className="loc-space-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.4fr',
              border: '1px solid var(--gold)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--gold)' }}>
              {loc.spaces.map((sp, i) => {
                const isActive = i === spaceIdx;
                return (
                  <button
                    key={sp.name}
                    type="button"
                    onClick={() => setSpaceIdx(i)}
                    style={{
                      flex: 1,
                      textAlign: 'left',
                      padding: '2rem 2.2rem',
                      background: isActive ? 'var(--bg-cream)' : '#000',
                      color: isActive ? '#000' : 'var(--text-cream)',
                      borderBottom: i < loc.spaces.length - 1 ? '1px solid var(--gold)' : 'none',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div style={{ fontSize: '0.76rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: isActive ? '#7d520e' : 'var(--gold-light)', marginBottom: '0.35rem' }}>
                      {sp.capacity}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '0 0 0.55rem', fontWeight: 400 }}>
                      {sp.name}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', lineHeight: 1.5, margin: 0, opacity: isActive ? 0.9 : 0.72 }}>
                      {sp.description}
                    </p>
                  </button>
                );
              })}
            </div>
            <div style={{ position: 'relative', minHeight: '420px', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSpace.name}
                  src={activeSpace.image}
                  alt={activeSpace.name}
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.5 }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Group Dining 3-Card Row */}
      <section className="stroke-full" style={{ padding: '5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', textAlign: 'center', margin: '0 0 3rem', fontWeight: 400 }}>
            Group Dining &amp; Private Events
          </h2>
          <div className="loc-events-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {loc.eventRooms.map((room) => (
              <div key={room.name} style={{ border: '1px solid var(--gold)', background: '#070605', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <img loading="lazy" decoding="async" src={room.image} alt={room.name} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
                <div style={{ padding: '1.6rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>{room.guests}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: 0, fontWeight: 400 }}>{room.name}</h3>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', color: 'var(--text-cream-muted)', margin: 0 }}>{room.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Behind It All Carousel */}
      <section className="stroke-full" style={{ padding: '5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 3rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '0 0 2.5rem', fontWeight: 400 }}>
            The Team Behind It All
          </h2>
          <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button type="button" onClick={() => setTeamIdx((i) => (i - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length)} aria-label="Previous team member" style={{ color: 'var(--gold)' }}>
              <ChevronLeft size={34} strokeWidth={1.2} />
            </button>
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.2fr', border: '1px solid var(--gold)', background: '#070605', textAlign: 'left' }} className="team-carousel-card">
              <img loading="lazy" decoding="async" src={activeLeader.image} alt={activeLeader.name} style={{ width: '100%', height: '290px', objectFit: 'cover' }} />
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>{activeLeader.role}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: '0.4rem 0 0.85rem', fontWeight: 400 }}>{activeLeader.name}</h3>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: 'var(--text-cream-muted)', lineHeight: 1.55, margin: 0 }}>{activeLeader.bio}</p>
              </div>
            </div>
            <button type="button" onClick={() => setTeamIdx((i) => (i + 1) % TEAM_MEMBERS.length)} aria-label="Next team member" style={{ color: 'var(--gold)' }}>
              <ChevronRight size={34} strokeWidth={1.2} />
            </button>
          </div>
          <div style={{ marginTop: '2.2rem' }}>
            <Link to="/ourteam" className="btn-gold-outline">See the Full Team</Link>
          </div>
        </div>
      </section>

      {/* Map & Details */}
      <section className="stroke-full">
        <div className="inner-frame loc-space-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ borderRight: '1px solid var(--gold)', minHeight: '460px' }}>
            <Suspense fallback={<div style={{ width: '100%', height: '100%', minHeight: '460px', background: '#050504' }} />}>
              <LocationMap
                locationName={loc.shortName}
                streetLabelA={loc.streetLabelA}
                streetLabelB={loc.streetLabelB}
                landmark={loc.landmark}
                accentColor={loc.accentHex}
                pinX={loc.pinX}
                pinY={loc.pinY}
              />
            </Suspense>
          </div>
          <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', margin: '0 0 1.4rem', fontWeight: 400 }}>Visit {loc.shortName}</h2>
            <DottedEmblemDivider color="var(--gold)" emblemSize={30} />
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--gold-light)', margin: '1.6rem 0 1rem' }}>{loc.address}</p>
            {loc.hours.map((h) => (
              <p key={h.label} style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', margin: '0.2rem 0' }}>
                {h.label}: {h.time}
              </p>
            ))}
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: 'var(--text-cream-muted)', marginTop: '1rem' }}>
              {loc.phone} · {loc.email}
            </p>
          </div>
        </div>
      </section>

      <NewsletterSection />

      {/* FAQs Accordion */}
      <section className="stroke-full" style={{ padding: '5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 2.5rem', maxWidth: '860px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', textAlign: 'center', margin: '0 0 2.5rem', fontWeight: 400 }}>
            Frequently Asked Questions
          </h2>
          <div style={{ borderTop: '1px solid rgba(182,127,48,0.45)' }}>
            {loc.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} style={{ borderBottom: '1px solid rgba(182,127,48,0.45)' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.35rem 0.5rem',
                      textAlign: 'left',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.1rem',
                      color: isOpen ? 'var(--gold-bright)' : 'var(--text-cream)',
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} color="var(--gold)" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease', flexShrink: 0 }} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', lineHeight: 1.6, color: 'var(--text-cream-muted)', padding: '0 0.5rem 1.4rem', margin: 0 }}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .loc-space-grid, .loc-events-row, .team-carousel-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
