import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Instagram, Facebook } from 'lucide-react';
import { KhyberEmblem } from './Ornaments';
import { NewsletterBar } from './NewsletterBar';

const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Full Menu', to: '/menus/columbus' },
      { label: 'BBQ & Tandoor', to: '/locations/bbq-tandoor' },
      { label: 'Dish Guide', to: '/edukhyber' },
      { label: 'Press & Video', to: '/press' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    title: 'Order',
    links: [
      { label: 'DoorDash Delivery', to: '/locations/takeout-delivery' },
      { label: 'Uber Eats / Grubhub', to: '/locations/takeout-delivery' },
      { label: 'Catering Trays', to: '/events' },
      { label: 'Direct Pickup', to: '/locations/columbus' },
    ],
  },
  {
    title: 'Visit',
    links: [
      { label: '425 Industrial Mile Rd', to: '/our-locations' },
      { label: 'Columbus, OH 43228', to: '/our-locations' },
      { label: '(614) 275-2022', to: '/locations/columbus' },
      { label: 'Daily 11 AM – 9:30 PM', to: '/our-locations' },
    ],
  },
];

export const Footer: React.FC = () => {
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  return (
    <footer
      style={{
        background: '#000000',
        position: 'relative',
        paddingTop: '4.5rem',
        borderTop: '1px solid var(--gold)',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 3.2rem' }}>
        {/* Top Row: 6 Columns (3 link groups + 3 social brand badges) */}
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(120px, 1fr)) repeat(3, minmax(130px, 1.15fr))',
            gap: '2.5rem 2rem',
            paddingBottom: '4rem',
            borderBottom: '1px solid rgba(182, 127, 48, 0.28)',
          }}
        >
          {FOOTER_COLUMNS.map((col) => {
            const isOpen = openAcc === col.title;
            return (
              <div key={col.title} className="footer-col">
                <button
                  type="button"
                  onClick={() => setOpenAcc((prev) => (prev === col.title ? null : col.title))}
                  className="footer-col__heading"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.88rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-light)',
                    marginBottom: '1.15rem',
                    textAlign: 'left',
                  }}
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    size={14}
                    className="footer-mobile-chev"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
                <ul
                  className={`footer-col__list ${isOpen ? 'is-open' : ''}`}
                  style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.68rem' }}
                >
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        style={{
                          fontSize: '0.92rem',
                          color: 'var(--text-cream-muted)',
                          transition: 'color 0.25s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-cream)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-cream-muted)')}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Social columns tailored to Dera Khyber Columbus OH */}
          {[
            { label: 'Dera Khyber', sub: 'Columbus, OH 43228', showAll: true, href: 'https://www.facebook.com/jazba.com.pk/videos/now-open-to-the-public-dera-khyber-columbus-oh-usa/1495742195292842/' },
            { label: 'Catering & Events', sub: '(614) 275-2022', showAll: false, href: '/events' },
            { label: 'Featured Video', sub: 'Daily Jazba News', showAll: false, href: 'https://www.facebook.com/jazba.com.pk/videos/now-open-to-the-public-dera-khyber-columbus-oh-usa/1495742195292842/' },
          ].map((soc) => (
            <div key={soc.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.84rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-cream)',
                }}
              >
                {soc.label}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-cream-muted)', marginTop: '-0.55rem' }}>
                {soc.sub}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <a
                  href={soc.href}
                  target={soc.href.startsWith('http') ? '_blank' : undefined}
                  rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={`${soc.label} Facebook`}
                  style={{ color: 'var(--gold-light)' }}
                >
                  <Facebook size={18} strokeWidth={1.6} />
                </a>
                {soc.showAll && (
                  <>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${soc.label} Instagram`}
                      style={{ color: 'var(--gold-light)' }}
                    >
                      <Instagram size={18} strokeWidth={1.6} />
                    </a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Newsletter Row */}
        <div style={{ padding: '3.5rem 0 4.5rem' }}>
          <NewsletterBar compact />
        </div>

        {/* Monumental Outlined Gold Wordmark */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(0.5rem, 1.8vw, 2rem)',
            padding: '1rem 0 3.6rem',
            userSelect: 'none',
          }}
        >
          <span className="footer-wordmark">DERA</span>
          <KhyberEmblem size={66} color="#b67f30" bgColor="#000" />
          <span className="footer-wordmark">KHYBER</span>
        </div>
      </div>

      {/* Bottom Rule with Straddling Plaque */}
      <div style={{ position: 'relative', borderTop: '1px solid var(--gold)', marginTop: '0.2rem' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#000',
            border: '1px solid var(--gold)',
            padding: '0.35rem 1.8rem',
            whiteSpace: 'nowrap',
            fontSize: '0.78rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--gold-light)',
          }}
        >
          Columbus, OH · 425 Industrial Mile Rd
        </div>

        <div
          className="inner-frame"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            padding: '2.1rem 3.2rem 1.8rem',
            fontSize: '0.82rem',
            color: 'var(--text-cream-muted)',
          }}
        >
          <span>© Dera Khyber Restaurant 2026 · Columbus, OH</span>
          <div style={{ display: 'flex', gap: '1.8rem' }}>
            <Link to="/our-locations">Site Credits</Link>
            <Link to="/privacypolicy">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wordmark {
          font-family: var(--font-display);
          font-size: clamp(2.6rem, 8.2vw, 7.6rem);
          line-height: 0.9;
          letter-spacing: 0.1em;
          color: transparent;
          -webkit-text-stroke: 1.2px #b67f30;
          text-transform: uppercase;
        }
        .footer-mobile-chev {
          display: none;
        }
        @media (max-width: 991px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .footer-col {
            border-bottom: 1px solid rgba(182,127,48,0.22);
            padding-bottom: 0.85rem;
          }
          .footer-mobile-chev {
            display: block;
          }
          .footer-col__list {
            display: none !important;
          }
          .footer-col__list.is-open {
            display: flex !important;
            padding-bottom: 0.65rem;
          }
        }
      `}</style>
    </footer>
  );
};
