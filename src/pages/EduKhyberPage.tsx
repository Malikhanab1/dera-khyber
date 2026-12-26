import React from 'react';
import { DISH_GUIDE_ITEMS } from '../data/menuData';
import { KhyberEmblem, DottedEmblemDivider } from '../components/Ornaments';

export const EduKhyberPage: React.FC = () => {
  return (
    <div style={{ background: '#000', paddingBottom: '6rem' }}>
      <section className="stroke-full" style={{ padding: '5.5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="inner-frame" style={{ padding: '0 2rem', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <KhyberEmblem size={64} color="var(--gold)" bgColor="#000" animated />
          </div>
          <span style={{ fontSize: '0.82rem', letterSpacing: '0.26em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
            Authentic Flavors · Columbus, OH
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 5.5vw, 4.8rem)', margin: '0.6rem 0 1.2rem', fontWeight: 400 }}>
            Dish Guide
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.26rem', color: 'var(--text-cream-muted)', maxWidth: '680px', margin: '0 auto' }}>
            Explore the heritage behind our slow-simmered Beef &amp; Lamb Nihari, blazing Kadai curries, smoky Seekh &amp; Chapli Kebabs, and fresh clay-oven naan.
          </p>
        </div>
      </section>

      <div className="inner-frame" style={{ padding: '4.5rem 3rem 0' }}>
        <div className="edu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
          {DISH_GUIDE_ITEMS.map((dish) => (
            <article key={dish.id} style={{ border: '1px solid var(--gold)', padding: '6px', background: '#060504' }}>
              <div style={{ border: '1px solid rgba(194,138,54,0.45)', padding: '2.2rem', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: '0.6rem' }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: 0, fontWeight: 400 }}>{dish.name}</h2>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: 'var(--gold-light)' }}>{dish.urdu}</span>
                </div>
                <p style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', margin: '0 0 1.2rem' }}>
                  {dish.aka}
                </p>
                <DottedEmblemDivider color="var(--gold)" emblemSize={24} />
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', lineHeight: 1.6, color: 'rgba(239,232,219,0.88)', margin: '1.4rem 0' }}>
                  {dish.description}
                </p>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-cream-muted)', borderTop: '1px solid rgba(194,138,54,0.28)', paddingTop: '1rem' }}>
                  <div><strong style={{ color: 'var(--gold-light)' }}>Best Cooked:</strong> {dish.bestCooked}</div>
                  <div style={{ marginTop: '0.3rem' }}><strong style={{ color: 'var(--gold-light)' }}>Style:</strong> {dish.style}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .edu-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
