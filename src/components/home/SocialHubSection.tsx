import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/siteData';
import { CornerFretwork } from '../Ornaments';

const CHANNELS = [
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Dera Khyber Restaurent',
    caption: '“Real Pakistani & Indian comfort food in Ohio — rich bone-in gravies, smoky kebabs & hospitality that feels like family.”',
    cta: 'Watch FB Reel',
    href: BUSINESS_INFO.facebookReelUrl,
    profileHref: BUSINESS_INFO.facebookUrl,
    accent: '#6e1420',
    tag: 'Official Page',
  },
  {
    id: 'instagram',
    platform: 'Instagram Reels',
    handle: '@derakhyber_restaurent',
    caption: '“POV: You finally found the spot people drive back for twice a week. Slow-simmered bowls & charred skewers.”',
    cta: 'Watch IG Reel',
    href: BUSINESS_INFO.instagramReelUrl,
    profileHref: BUSINESS_INFO.instagramUrl,
    accent: '#8a1e38',
    tag: 'Reels & Highlights',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@derakhyber_restaurent',
    caption: '“Wait till the end — would you clear the bowl or the kebabs first? #614Foodie #HalalFoodie #ColumbusCheck”',
    cta: 'Watch on TikTok',
    href: BUSINESS_INFO.tiktokVideoUrl,
    profileHref: BUSINESS_INFO.tiktokUrl,
    accent: '#1e4d2e',
    tag: 'Grill Clips',
  },
  {
    id: 'youtube',
    platform: 'YouTube Shorts',
    handle: '@DeraKhyberRestaurent',
    caption: '“Why Locals Keep Coming Back to Dera Khyber in Columbus, OH — BBQ platters, curries & real diner moments.”',
    cta: 'Watch Short',
    href: BUSINESS_INFO.youtubeShortUrl,
    profileHref: BUSINESS_INFO.youtubeUrl,
    accent: '#7d1924',
    tag: 'Full Tours',
  },
];

export const SocialHubSection: React.FC = () => {
  return (
    <section
      className="stroke-full"
      style={{
        background: 'radial-gradient(circle at 50% 0%, rgba(110,20,32,0.28) 0%, #050203 65%)',
        padding: '5.5rem 0',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.2rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--gold-light)',
            }}
          >
            Official Social Channels
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)',
              color: 'var(--text-cream)',
              margin: '0.55rem 0 0.7rem',
              fontWeight: 400,
            }}
          >
            Follow the Fire
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.18rem',
              color: 'var(--text-cream-muted)',
              maxWidth: '580px',
              margin: '0 auto',
            }}
          >
            A taste of tradition, made royal — watch daily grill clips, fresh tandoor pours, and Columbus guest reactions.
          </p>
        </div>

        <div
          className="social-hub-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
        >
          {CHANNELS.map((ch, idx) => (
            <motion.article
              key={ch.id}
              initial={{ opacity: 0.85, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              style={{
                position: 'relative',
                border: '1px solid var(--gold)',
                background: `linear-gradient(180deg, ${ch.accent}44 0%, #0a0506 58%)`,
                padding: '2rem 1.5rem 1.65rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0 }}>
                <CornerFretwork position="tl" size={18} color="#c28a36" />
              </div>
              <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
                <CornerFretwork position="br" size={18} color="#c28a36" />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                    {ch.tag}
                  </span>
                  <span style={{ color: 'var(--gold-bright)', fontWeight: 700, fontSize: '0.86rem' }}>
                    {ch.id === 'facebook' && <Facebook size={17} />}
                    {ch.id === 'instagram' && <Instagram size={17} />}
                    {ch.id === 'tiktok' && '♪'}
                    {ch.id === 'youtube' && '▶'}
                  </span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 0.25rem', color: '#efe8db', fontWeight: 400 }}>
                  {ch.platform}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--gold-bright)', margin: '0 0 1rem', letterSpacing: '0.03em' }}>
                  {ch.handle}
                </p>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', lineHeight: 1.52, color: 'rgba(239,232,219,0.86)', margin: 0 }}>
                  {ch.caption}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <a
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ochre"
                  style={{ width: '100%', padding: '0.72rem 1rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', gap: '0.4rem' }}
                >
                  {ch.cta} <ExternalLink size={12} />
                </a>
                <a
                  href={ch.profileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textAlign: 'center',
                    fontSize: '0.76rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--text-cream-muted)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                    paddingTop: '0.2rem',
                  }}
                >
                  Visit Profile
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1120px) {
          .social-hub-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .social-hub-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
