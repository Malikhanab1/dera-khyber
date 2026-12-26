import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { KhyberEmblem, CornerFretwork } from './Ornaments';
import { NewsletterBar } from './NewsletterBar';

const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Full Menu', to: '/menu' },
      { label: 'Reservations', to: '/reservations' },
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
                  aria-expanded={isOpen}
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

          {/* Official Dera Khyber Social Profiles */}
          {[
            {
              label: 'Facebook & IG',
              sub: '@derakhyber_restaurent',
              links: [
                { icon: 'fb', href: BUSINESS_INFO.facebookUrl, label: 'Official Facebook' },
                { icon: 'ig', href: BUSINESS_INFO.instagramUrl, label: 'Instagram Reels' },
              ],
            },
            {
              label: 'TikTok & Shorts',
              sub: 'Reels & Grill Clips',
              links: [
                { icon: 'tt', href: BUSINESS_INFO.tiktokUrl, label: 'TikTok' },
                { icon: 'yt', href: BUSINESS_INFO.youtubeUrl, label: 'YouTube Channel' },
              ],
            },
            {
              label: 'Contact Us',
              sub: BUSINESS_INFO.email,
              links: [
                { icon: 'mail', href: `mailto:${BUSINESS_INFO.email}`, label: 'Email Dera Khyber' },
              ],
            },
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                {soc.links.map((lk) => (
                  <a
                    key={lk.label}
                    href={lk.href}
                    target={lk.href.startsWith('http') ? '_blank' : undefined}
                    rel={lk.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={lk.label}
                    title={lk.label}
                    style={{ color: 'var(--gold-light)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em' }}
                  >
                    {lk.icon === 'fb' && <Facebook size={18} strokeWidth={1.6} />}
                    {lk.icon === 'ig' && <Instagram size={18} strokeWidth={1.6} />}
                    {lk.icon === 'tt' && 'TT'}
                    {lk.icon === 'yt' && 'YT'}
                    {lk.icon === 'mail' && '✉ Email'}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Newsletter Row */}
        <div style={{ padding: '3.5rem 0 4.5rem' }}>
          <NewsletterBar compact />
        </div>

        {/* Monumental Full-Width Glowing Outlined Gold Wordmark matching tail_08.jpg */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(0.5rem, 1.8vw, 1.8rem)',
            padding: '1.5rem 0 4.5rem',
            userSelect: 'none',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <span className="footer-wordmark">DERA</span>
          <div className="footer-emblem-glow">
            <KhyberEmblem size={116} color="var(--gold-light)" bgColor="#000" />
          </div>
          <span className="footer-wordmark">KHYBER</span>
        </div>

        {/* Bottom-left & Bottom-right corner fretwork lattice matching tail_08.jpg */}
        <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
          <CornerFretwork position="bl" size={38} color="var(--gold)" />
        </div>
        <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
          <CornerFretwork position="br" size={38} color="var(--gold)" />
        </div>
      </div>

      {/* Bottom Rule with Notched Framed Plaque */}
      <div style={{ position: 'relative', borderTop: '1px solid var(--gold)', marginTop: '0px' }}>
        <div
          className="notched-plaque"
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#000',
            padding: '0.52rem 2.2rem',
            whiteSpace: 'nowrap',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.88rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--gold-light)',
            textShadow: '0 0 14px rgba(182,127,48,0.45)',
          }}
        >
          <span className="notched-plaque__dot notched-plaque__dot--tl" />
          <span className="notched-plaque__dot notched-plaque__dot--tr" />
          <span className="notched-plaque__dot notched-plaque__dot--bl" />
          <span className="notched-plaque__dot notched-plaque__dot--br" />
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
            padding: '2.4rem 3.2rem 1.8rem',
            fontSize: '0.84rem',
            color: 'var(--text-cream-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
            © Dera Khyber 2026
            <span style={{ color: 'var(--gold)' }}>◆</span>
            <Link to="/our-locations" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              (614) 275-2022
            </Link>
          </span>
          <div style={{ display: 'flex', gap: '1.6rem', alignItems: 'center' }}>
            <Link to="/privacypolicy" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              <span style={{ color: 'var(--gold)' }}>◆</span>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wordmark {
          font-family: var(--font-sans);
          font-size: clamp(2rem, 7.6vw, 7.2rem);
          line-height: 0.9;
          letter-spacing: 0.05em;
          color: transparent;
          -webkit-text-stroke: 1.4px var(--gold-light);
          text-transform: uppercase;
          filter: drop-shadow(0 0 18px rgba(182, 127, 48, 0.42));
          white-space: nowrap;
        }
        .footer-emblem-glow {
          flex-shrink: 0;
          filter: drop-shadow(0 0 22px rgba(182, 127, 48, 0.46));
        }
        .footer-emblem-glow svg {
          width: clamp(46px, 7.8vw, 112px);
          height: clamp(46px, 7.8vw, 112px);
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
