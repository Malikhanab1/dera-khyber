import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import { LOCATIONS } from '../data/siteData';
import { MENU_CATEGORIES } from '../data/menuData';
import { KhyberEmblem, MenuEngraving, DottedEmblemDivider } from '../components/Ornaments';

export const MenusPage: React.FC = () => {
  const { slug = 'islamabad' } = useParams();
  const activeLoc = LOCATIONS.find((l) => l.slug === slug) || LOCATIONS[0];
  const [activeCategoryId, setActiveCategoryId] = useState(MENU_CATEGORIES[0].id);

  const activeCategory = MENU_CATEGORIES.find((c) => c.id === activeCategoryId) || MENU_CATEGORIES[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div style={{ background: '#000', paddingBottom: '5rem' }}>
      {/* Black Brand Header + Location Switcher */}
      <section className="stroke-full" style={{ padding: '4.2rem 0 3rem', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', letterSpacing: '0.14em', color: 'var(--text-cream)' }}>
              DERA
            </span>
            <KhyberEmblem size={42} color="#b67f30" filled />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.6vw, 3rem)', letterSpacing: '0.14em', color: 'var(--text-cream)' }}>
              KHYBER
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.3rem, 2.2vw, 1.95rem)',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: activeLoc.accentHex === '#1e4d2e' ? '#58a871' : activeLoc.accentHex,
              margin: '0 0 2.4rem',
              fontWeight: 400,
            }}
          >
            {activeLoc.displayName}
          </h1>

          {/* Location Pill Switcher */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.65rem' }}>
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
        </div>
      </section>

      {/* Cream Double-Bordered Parchment Menu Book */}
      <div className="inner-frame" style={{ padding: '4rem clamp(1rem, 4vw, 4rem) 0' }}>
        <div
          className="menu-parchment"
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            ['--menu-accent' as string]: activeLoc.accentHex,
          }}
        >
          <div className="menu-parchment__inner">
            {/* Corner Dots */}
            <span className="notched-plaque__dot notched-plaque__dot--tl" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--tr" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--bl" style={{ background: activeLoc.accentHex }} />
            <span className="notched-plaque__dot notched-plaque__dot--br" style={{ background: activeLoc.accentHex }} />

            {/* Category Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem 1.8rem', marginBottom: '1.8rem' }}>
              {MENU_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryId(cat.id)}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.92rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: isActive ? activeLoc.accentHex : '#4b4338',
                      borderBottom: isActive ? `2px solid ${activeLoc.accentHex}` : '2px solid transparent',
                      paddingBottom: '0.45rem',
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <DottedEmblemDivider color="#b67f30" emblemSize={30} />

            {/* Section Anchor Sub-Nav */}
            {activeCategory.sections.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.6rem 1.3rem',
                  margin: '1.5rem 0 2rem',
                }}
              >
                {activeCategory.sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '0.98rem',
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

            {/* Download Button */}
            <div style={{ textAlign: 'center', margin: '1.6rem 0 3.2rem' }}>
              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  border: '1px solid #b67f30',
                  padding: '0.68rem 1.45rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#2c2214',
                }}
              >
                <Download size={14} color="#b67f30" />
                Download {activeCategory.label} Menu
              </button>
            </div>

            {/* Menu Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              {activeCategory.sections.map((sec) => (
                <section key={sec.id} id={sec.id} style={{ scrollMarginTop: '160px' }}>
                  {/* Flanked Section Heading + Vintage Engraving */}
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

                  {/* Signature Callout Box */}
                  {sec.callout && (
                    <div className="menu-callout-box" style={{ marginBottom: '2.4rem', textAlign: 'center' }}>
                      {sec.callout.badge && (
                        <span
                          style={{
                            display: 'inline-block',
                            fontSize: '0.72rem',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            color: '#8a5d10',
                            marginBottom: '0.45rem',
                          }}
                        >
                          {sec.callout.badge}
                        </span>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'center',
                          gap: '0.85rem',
                          flexWrap: 'wrap',
                          marginBottom: '0.55rem',
                        }}
                      >
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: activeLoc.accentHex, margin: 0 }}>
                          {sec.callout.name}
                        </h3>
                        <span style={{ color: '#9c6a18', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                          | {sec.callout.price}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.08rem',
                          lineHeight: 1.55,
                          maxWidth: '640px',
                          margin: '0 auto',
                          color: '#2a241b',
                        }}
                      >
                        {sec.callout.description}
                      </p>
                    </div>
                  )}

                  {/* Two-Column Editorial Menu Grid */}
                  <div
                    className="menu-items-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '1.85rem 3rem',
                    }}
                  >
                    {sec.items.map((item) => (
                      <div key={item.name} style={{ borderBottom: '1px dotted rgba(182,127,48,0.45)', paddingBottom: '1.1rem' }}>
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
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .menu-items-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
