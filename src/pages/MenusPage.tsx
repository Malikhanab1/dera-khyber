import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Search, Phone, X } from 'lucide-react';
import { LOCATIONS, BUSINESS_INFO } from '../data/siteData';
import { MENU_CATEGORIES } from '../data/menuData';
import { KhyberEmblem, MenuEngraving, DottedEmblemDivider } from '../components/Ornaments';

export const MenusPage: React.FC = () => {
  const { slug = 'columbus' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeLoc = LOCATIONS.find((l) => l.slug === slug) || LOCATIONS[0];
  const initialTab = searchParams.get('tab');
  const validInitialTab = MENU_CATEGORIES.some((c) => c.id === initialTab)
    ? (initialTab as string)
    : MENU_CATEGORIES[0].id;
  const [activeCategoryId, setActiveCategoryId] = useState(validInitialTab);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && MENU_CATEGORIES.some((c) => c.id === tabParam)) {
      setActiveCategoryId(tabParam);
    }
  }, [searchParams]);

  const activeCategory = MENU_CATEGORIES.find((c) => c.id === activeCategoryId) || MENU_CATEGORIES[0];

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeCategory.sections;
    return activeCategory.sections
      .map((sec) => ({
        ...sec,
        items: sec.items.filter(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            it.description.toLowerCase().includes(q) ||
            sec.title.toLowerCase().includes(q)
        ),
        callout:
          sec.callout &&
          (sec.callout.name.toLowerCase().includes(q) || sec.callout.description.toLowerCase().includes(q))
            ? sec.callout
            : undefined,
      }))
      .filter((sec) => sec.items.length > 0 || sec.callout);
  }, [activeCategory, query]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ background: '#000', paddingBottom: '5.5rem' }}>
      {/* Black Brand Header + Location/Menu Switcher */}
      <section className="stroke-full" style={{ padding: '4.5rem 0 3.2rem', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '0.7rem' }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', letterSpacing: '0.14em', color: 'var(--text-cream)' }}>
              DERA
            </span>
            <KhyberEmblem size={42} color="var(--gold)" filled animated />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', letterSpacing: '0.14em', color: 'var(--text-cream)' }}>
              KHYBER
            </span>
          </motion.div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.3rem, 2.2vw, 1.95rem)',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: activeLoc.accentHex === '#1e4d2e' ? '#58a871' : activeLoc.accentHex,
              margin: '0 0 0.7rem',
              fontWeight: 400,
            }}
          >
            {activeLoc.displayName} · Menu
          </h1>

          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-cream-muted)', margin: '0 auto 2.2rem', maxWidth: '580px' }}>
            {BUSINESS_INFO.fullAddress} · Call{' '}
            <a href={BUSINESS_INFO.phoneHref} style={{ color: 'var(--gold-bright)', textDecoration: 'underline' }}>
              {BUSINESS_INFO.phone}
            </a>{' '}
            for pickup &amp; catering
          </p>

          {/* Menu Accent Switcher Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.65rem', marginBottom: '1.8rem' }}>
            {LOCATIONS.map((loc) => {
              const isSelected = loc.slug === activeLoc.slug;
              return (
                <Link
                  key={loc.slug}
                  to={`/menus/${loc.slug}`}
                  style={{
                    padding: '0.58rem 1.25rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    border: `1px solid ${isSelected ? loc.accentHex : 'var(--gold)'}`,
                    background: isSelected ? loc.accentHex : 'transparent',
                    color: '#efe8db',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {loc.shortName}
                </Link>
              );
            })}
          </div>

          {/* Quick Order Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/reservations" className="btn-cream" style={{ padding: '0.65rem 1.35rem', fontSize: '0.82rem' }}>
              Reserve a Table
            </Link>
            <a href={BUSINESS_INFO.doordashUrl} target="_blank" rel="noopener noreferrer" className="btn-gold-outline" style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}>
              DoorDash
            </a>
            <a href={BUSINESS_INFO.ubereatsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold-outline" style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}>
              Uber Eats
            </a>
            <a href={BUSINESS_INFO.grubhubUrl} target="_blank" rel="noopener noreferrer" className="btn-gold-outline" style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}>
              Grubhub
            </a>
          </div>
        </div>
      </section>

      {/* Cream Double-Bordered Parchment Menu Book */}
      <div className="inner-frame" style={{ padding: '4rem clamp(1rem, 4vw, 4rem) 0' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="menu-parchment"
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            ['--menu-accent' as string]: activeLoc.accentHex === '#1e4d2e' ? '#6e1420' : activeLoc.accentHex,
          }}
        >
          <div className="menu-parchment__inner">
            <span className="notched-plaque__dot notched-plaque__dot--tl" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--tr" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--bl" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--br" style={{ background: activeLoc.accentHex }} />

            {/* Animated Category Tabs with sliding layoutId underline */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem 2.2rem', marginBottom: '1.8rem' }}>
              {MENU_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategoryId(cat.id);
                      setQuery('');
                      setSearchParams(cat.id === MENU_CATEGORIES[0].id ? {} : { tab: cat.id }, { replace: true });
                    }}
                    style={{
                      position: 'relative',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.94rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: isActive ? activeLoc.accentHex : '#4b4338',
                      paddingBottom: '0.55rem',
                    }}
                  >
                    {cat.label}
                    {isActive && (
                      <motion.span
                        layoutId="menu-cat-underline"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: '2px',
                          background: activeLoc.accentHex,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <DottedEmblemDivider color="var(--gold)" emblemSize={30} />

            {/* Live Search Bar + Anchor Sub-Nav */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.3rem', margin: '1.8rem 0 2.4rem' }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '420px',
                }}
              >
                <Search size={16} color="#825711" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes (e.g., Nihari, Biryani, Naan, Kebab)..."
                  aria-label="Search menu dishes"
                  style={{
                    width: '100%',
                    padding: '0.78rem 2.4rem 0.78rem 2.7rem',
                    border: '1px solid var(--gold)',
                    background: 'rgba(255,255,255,0.45)',
                    color: '#141210',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.05rem',
                    outline: 'none',
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#6b470c' }}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {activeCategory.sections.length > 1 && !query && (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem 1.3rem' }}>
                  {activeCategory.sections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1rem',
                        fontStyle: 'italic',
                        color: '#3f362a',
                        textDecoration: 'underline',
                        textDecorationColor: 'rgba(182,127,48,0.6)',
                        textUnderlineOffset: '4px',
                      }}
                    >
                      {sec.title}
                    </button>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    border: '1px solid var(--gold)',
                    padding: '0.65rem 1.4rem',
                    fontSize: '0.8rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#2c2214',
                  }}
                >
                  <Download size={14} color="var(--gold)" />
                  Print {activeCategory.label}
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: activeLoc.accentHex,
                    color: '#efe8db',
                    padding: '0.65rem 1.4rem',
                    fontSize: '0.8rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Phone size={13} />
                  Call to Order
                </a>
              </div>
            </div>

            {/* Animated Menu Sections */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategoryId}-${query}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}
              >
                {filteredSections.length === 0 ? (
                  <p style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#4b4338', padding: '2rem 0' }}>
                    No dishes matched “{query}”. Try searching for Nihari, Kebab, Kadai, or Naan.
                  </p>
                ) : (
                  filteredSections.map((sec) => (
                    <section key={sec.id} id={sec.id} style={{ scrollMarginTop: '160px' }}>
                      <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
                        {sec.engraving && (
                          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
                            <MenuEngraving type={sec.engraving} color={activeLoc.accentHex} />
                          </div>
                        )}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                          <div className="dotted-gold-line" />
                          <h2
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: 'clamp(1.7rem, 2.6vw, 2.3rem)',
                              fontWeight: 600,
                              color: activeLoc.accentHex,
                              margin: 0,
                            }}
                          >
                            {sec.title}
                          </h2>
                          <div className="dotted-gold-line" />
                        </div>
                      </div>

                      {sec.callout && (
                        <motion.div
                          initial={{ opacity: 0.92, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.32 }}
                          className="menu-callout-box"
                          style={{ marginBottom: '2.4rem', textAlign: 'center' }}
                        >
                          {sec.callout.badge && (
                            <span style={{ display: 'inline-block', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8a5d10', marginBottom: '0.45rem' }}>
                              {sec.callout.badge}
                            </span>
                          )}
                          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: activeLoc.accentHex, margin: 0 }}>
                              {sec.callout.name}
                            </h3>
                            <span style={{ color: '#9c6a18', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                              | {sec.callout.price}
                            </span>
                          </div>
                          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', lineHeight: 1.55, maxWidth: '640px', margin: '0 auto', color: '#2a241b' }}>
                            {sec.callout.description}
                          </p>
                        </motion.div>
                      )}

                      <div className="menu-items-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.85rem 3rem' }}>
                        {sec.items.map((item) => (
                          <motion.div
                            key={item.name}
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.2 }}
                            style={{ borderBottom: '1px dotted rgba(182,127,48,0.45)', paddingBottom: '1.1rem' }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: '0.35rem' }}>
                              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#141210', margin: 0, fontWeight: 400 }}>
                                {item.name}
                              </h4>
                              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.98rem', color: '#9c6a18', whiteSpace: 'nowrap' }}>
                                {item.price}
                              </span>
                            </div>
                            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', lineHeight: 1.48, color: '#3b3328', margin: 0 }}>
                              {item.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </section>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .menu-items-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
