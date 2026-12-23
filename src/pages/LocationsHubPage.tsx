import React from 'react';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { AboutMantraSection } from '../components/home/AboutMantraSection';
import { LocationsGridSection } from '../components/home/LocationsGridSection';
import { WhatsNewCarousel } from '../components/home/WhatsNewCarousel';
import { ExperienceTabsSection } from '../components/home/ExperienceTabsSection';
import { VisitUsSection } from '../components/home/VisitUsSection';

interface LocationsHubPageProps {
  onOpenReserve: (slug?: string) => void;
}

export const LocationsHubPage: React.FC<LocationsHubPageProps> = ({ onOpenReserve }) => {
  return (
    <div style={{ background: '#000' }}>
      <section className="stroke-full" style={{ padding: '4.5rem 0 3.5rem', textAlign: 'center' }}>
        <div className="inner-frame" style={{ padding: '0 2rem' }}>
          <span style={{ fontSize: '0.82rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
            Reservations
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 4.8vw, 4rem)', margin: '0.8rem 0 1rem', fontWeight: 400 }}>
            Our Locations
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', color: 'var(--text-cream-muted)', maxWidth: '640px', margin: '0 auto 2rem' }}>
            Choose your sanctuary and reserve a glowing brass charcoal table across Pakistan and Dubai.
          </p>
          <button type="button" onClick={() => onOpenReserve('islamabad')} className="btn-cream">
            Quick Reserve a Table
          </button>
        </div>
      </section>
      <LocationsGridSection />
      <VisitUsSection onOpenReserve={(slug) => onOpenReserve(slug)} />
      <NewsletterSection />
      <AboutMantraSection />
      <WhatsNewCarousel />
      <ExperienceTabsSection />
    </div>
  );
};
