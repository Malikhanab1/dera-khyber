import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { KhyberEmblem, CornerFretwork, DottedEmblemDivider } from '../components/Ornaments';

const PILLARS = [
  {
    num: '01',
    title: 'Authentic Spices',
    desc: 'Heirloom whole spices toasted and layered carefully for deep aroma in every pot of Beef Nihari, Goat Korma, and Haleem.',
  },
  {
    num: '02',
    title: 'Live Fire & Tandoor',
    desc: 'Hand-shaped Seekh & Chapli Kebabs cooked to order alongside blistered Plain, Butter, and Garlic Naan fresh from our clay oven.',
  },
  {
    num: '03',
    title: 'Emerald Hospitality',
    desc: 'Rooted in warm family welcome — plush green velvet booths, golden lighting, and attentive service that feels like home.',
  },
  {
    num: '04',
    title: 'Generous Value',
    desc: 'Memorable dining with honest portions and very reasonable prices for weekday lunches, family nights, and catering feasts.',
  },
];

const TIMELINE = [
  {
    era: 'Heritage',
    title: 'Recipes Passed Down Through Generations',
    text: 'Born from the iconic spice traditions of Khyber and the classic dining halls of Pakistan — where hospitality is an art form and slow-simmered dishes unite the table.',
  },
  {
    era: 'The Craft',
    title: 'Mastering Fire, Clay & Time',
    text: 'From overnight Beef & Lamb Nihari to sizzling iron-wok Kadai garnished with julienned ginger and fresh cilantro, nothing leaves our kitchen rushed.',
  },
  {
    era: 'Today',
    title: 'Now Open in Columbus, Ohio',
    text: 'Welcoming guests daily at 425 Industrial Mile Rd, Columbus, OH 43228 for dine-in feasts, quick takeout, DoorDash/Uber Eats delivery, and event catering trays.',
  },
];

const PRAISE = [
  {
    quote: '“Masha Allah, the food was very delicious. It was great — we have already come twice in a week!”',
    author: 'Opening Week Guest · Columbus, OH',
  },
  {
    quote: '“The food is amazing, the hospitality is wonderful, and the prices are very reasonable.”',
    author: 'Featured in Daily Jazba News',
  },
  {
    quote: '“Fresh tandoori naan right out of the clay oven paired with Beef Nihari and Seekh Kebabs — unbeatable comfort.”',
    author: 'West Columbus Local Diner',
  },
];

const GALLERY = [
  { src: '/images/hero-grill.jpg', alt: 'Overhead charcoal BBQ spread' },
  { src: '/images/feast-tongs.jpg', alt: 'Sizzling kebabs over live embers' },
  { src: '/images/private-dining.jpg', alt: 'Family celebration feast table' },
  { src: '/images/experience-drinks.jpg', alt: 'Drinks and hospitality ambiance' },
];

export const AboutUsPage: React.FC = () => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = PRAISE[quoteIdx];

  return (
    <div style={{ background: '#000' }}>
      {/* Cinematic Opening Hero */}
      <section className="stroke-full" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          className="inner-frame"
          style={{
            position: 'relative',
            minHeight: '520px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '5.5rem 2rem',
            overflow: 'hidden',
          }}
        >
          <motion.img
            src="/images/experience-hospitality.jpg"
            alt="Inside Dera Khyber Columbus"
            initial={{ scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.35)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(182,127,48,0.18) 0%, rgba(0,0,0,0.78) 76%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '820px' }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
              <KhyberEmblem size={64} color="var(--gold-light)" bgColor="#000" animated />
            </motion.div>
            <p style={{ fontSize: '0.82rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--gold-light)', margin: '0 0 0.7rem' }}>
              Our Story · Columbus, Ohio
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.6rem, 5.4vw, 4.6rem)', lineHeight: 1.08, margin: '0 0 1rem', fontWeight: 400 }}>
              A Tradition of Flavor,<br />Fire &amp; Hospitality
            </h1>
            <p dir="rtl" lang="ur" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--gold-bright)', margin: '0 0 2rem' }}>
              درہ خیبر ریسٹورنٹ — ہماری کہانی
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/reservations" className="btn-cream">Reserve a Table</Link>
              <Link to="/menu" className="btn-gold-outline">Explore Our Menu</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Manifesto Split */}
      <section className="stroke-full">
        <div className="inner-frame about-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '560px' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            style={{
              padding: '5rem clamp(2rem, 5vw, 5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderRight: '1px solid var(--gold)',
            }}
            className="about-split-text"
          >
            <span style={{ fontSize: '0.78rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '0.8rem' }}>
              Welcome to Our Table
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.2vw, 3rem)', margin: '0 0 1.4rem', fontWeight: 400, lineHeight: 1.2 }}>
              Original Taste &amp; Warm Welcome on Industrial Mile Rd
            </h2>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', lineHeight: 1.68, color: 'rgba(239,232,219,0.88)', margin: '0 0 1.2rem' }}>
              When we opened our doors in Columbus, our goal was simple: create a place where the aroma of sweet spices, charred kebabs, and fresh clay-oven bread immediately feels like home.
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.14rem', lineHeight: 1.68, color: 'var(--text-cream-muted)', margin: 0 }}>
              Whether you join us inside our emerald-green velvet booths for Sunday Nihari, grab quick takeout after work, or order catering trays for a milestone celebration — every plate carries pride, generosity, and tradition.
            </p>
          </motion.div>

          <div style={{ overflow: 'hidden', minHeight: '380px' }}>
            <motion.img
              src="/images/careers-team.jpg"
              alt="Dera Khyber Columbus hospitality team"
              initial={{ scale: 1.07 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1 }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <section className="stroke-full" style={{ background: '#050403' }}>
        <div className="inner-frame about-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {[
            { big: 'Daily', small: '11:00 AM – 9:30 PM' },
            { big: 'Fresh', small: 'Clay-Oven Tandoori Naan' },
            { big: '43228', small: '425 Industrial Mile Rd' },
            { big: 'Call', small: '(614) 275-2022' },
          ].map((st, idx) => (
            <motion.div
              key={st.big}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              style={{
                padding: '3rem 1.5rem',
                textAlign: 'center',
                borderRight: idx < 3 ? '1px solid rgba(182,127,48,0.45)' : 'none',
              }}
              className="about-stat-cell"
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.2vw, 2.8rem)', color: 'var(--gold-light)', marginBottom: '0.4rem' }}>
                {st.big}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: 'var(--text-cream-muted)' }}>
                {st.small}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Four Pillars */}
      <section className="stroke-full" style={{ padding: '5.5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 3rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.78rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
              What Defines Us
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.1rem, 3.6vw, 3.2rem)', margin: '0.5rem 0 0', fontWeight: 400 }}>
              Our Four Pillars
            </h2>
          </div>

          <div className="pillars-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.4rem' }}>
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0.85, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                style={{
                  position: 'relative',
                  border: '1px solid var(--gold)',
                  padding: '2.4rem 1.8rem',
                  background: 'linear-gradient(180deg, #070605 0%, #0d0b08 100%)',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0 }}><CornerFretwork position="tl" size={20} /></div>
                <div style={{ position: 'absolute', bottom: 0, right: 0 }}><CornerFretwork position="br" size={20} /></div>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--gold)' }}>{pillar.num}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.38rem', margin: '0.6rem 0 0.85rem', fontWeight: 400, color: '#efe8db' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', lineHeight: 1.56, color: 'var(--text-cream-muted)', margin: 0 }}>
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Gold Heritage Timeline */}
      <section className="stroke-full" style={{ padding: '5.5rem 0', background: '#040403' }}>
        <div className="inner-frame" style={{ padding: '0 2.5rem', maxWidth: '880px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)', textAlign: 'center', margin: '0 0 3.5rem', fontWeight: 400 }}>
            Our Journey
          </h2>
          <div style={{ position: 'relative', borderLeft: '1px solid rgba(182,127,48,0.65)', paddingLeft: '2.4rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {TIMELINE.map((step, i) => (
              <motion.div
                key={step.era}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: i * 0.1 }}
                style={{ position: 'relative' }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-2.82rem',
                    top: '0.25rem',
                    width: '13px',
                    height: '13px',
                    borderRadius: '50%',
                    background: 'var(--gold-light)',
                    boxShadow: '0 0 14px rgba(210,157,75,0.8)',
                    border: '2px solid #000',
                  }}
                />
                <span style={{ fontSize: '0.76rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                  {step.era}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', margin: '0.35rem 0 0.6rem', fontWeight: 400 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', lineHeight: 1.62, color: 'var(--text-cream-muted)', margin: 0 }}>
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance Gallery */}
      <section className="stroke-full" style={{ padding: '5.5rem 0' }}>
        <div className="inner-frame" style={{ padding: '0 3rem' }}>
          <div className="about-gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.1rem' }}>
            {GALLERY.map((g, i) => (
              <motion.div
                key={g.src}
                initial={{ opacity: 0.85, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                style={{ overflow: 'hidden', border: '1px solid rgba(182,127,48,0.45)', aspectRatio: '4 / 5' }}
              >
                <motion.img
                  src={g.src}
                  alt={g.alt}
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.6 }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Praise Rotator */}
      <section className="stroke-full" style={{ padding: '5.5rem 0', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2.5rem', maxWidth: '860px', margin: '0 auto' }}>
          <DottedEmblemDivider color="var(--gold)" emblemSize={32} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', margin: '2.8rem 0' }}>
            <button type="button" onClick={() => setQuoteIdx((i) => (i - 1 + PRAISE.length) % PRAISE.length)} aria-label="Previous testimonial" style={{ color: 'var(--gold)' }}>
              <ChevronLeft size={32} strokeWidth={1.2} />
            </button>
            <div style={{ flex: 1, minHeight: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.3rem, 2.2vw, 1.85rem)', lineHeight: 1.48, color: '#efe8db', margin: '0 0 1rem' }}>
                    {currentQuote.quote}
                  </p>
                  <span style={{ fontSize: '0.82rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                    {currentQuote.author}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            <button type="button" onClick={() => setQuoteIdx((i) => (i + 1) % PRAISE.length)} aria-label="Next testimonial" style={{ color: 'var(--gold)' }}>
              <ChevronRight size={32} strokeWidth={1.2} />
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginTop: '1.2rem' }}>
            <Link to="/reservations" className="btn-cream">Book a Table</Link>
            <a href={BUSINESS_INFO.facebookVideoUrl} target="_blank" rel="noopener noreferrer" className="btn-gold-outline">
              Watch Opening Video
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .about-split { grid-template-columns: 1fr !important; }
          .about-split-text { border-right: none !important; border-bottom: 1px solid var(--gold); }
          .pillars-grid, .about-gallery, .about-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .about-stat-cell { border-bottom: 1px solid rgba(182,127,48,0.35); }
        }
        @media (max-width: 600px) {
          .pillars-grid, .about-gallery, .about-stats { grid-template-columns: 1fr !important; }
          .about-stat-cell { border-right: none !important; }
        }
      `}</style>
    </div>
  );
};
