import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { AboutMantraSection } from '../components/home/AboutMantraSection';
import { LocationsGridSection } from '../components/home/LocationsGridSection';
import { WhatsNewCarousel } from '../components/home/WhatsNewCarousel';
import { ExperienceTabsSection } from '../components/home/ExperienceTabsSection';
import { SplitFeatureSection } from '../components/home/SplitFeatureSection';
import { FeastParallaxSection } from '../components/home/FeastParallaxSection';
import { PressGridSection } from '../components/home/PressGridSection';
import { VisitUsSection } from '../components/home/VisitUsSection';

interface HomePageProps {
  onOpenReserve: (slug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenReserve }) => {
  return (
    <>
      <HeroSection />
      <NewsletterSection />
      <AboutMantraSection />
      <LocationsGridSection />
      <WhatsNewCarousel />
      <ExperienceTabsSection />
      <NewsletterSection />
      <SplitFeatureSection
        title="Careers"
        description="Passionate about live fire, rare cuts, and legendary hospitality? Join the craftsmen, chefs, and storytellers building Pakistan’s most iconic steakhouse collective."
        image="/images/careers-team.jpg"
        imageAlt="Dera Khyber hospitality team celebrating together"
        buttons={[
          { label: 'Join Our Team', to: '/careers' },
          { label: 'Meet Our Family', to: '/ourteam' },
        ]}
      />
      <SplitFeatureSection
        title="Private & Group Dining"
        description="From intimate anniversary feasts in the Margalla Vault to milestone celebrations in our Royal Hujra, elevate every gathering around the glowing hearth."
        image="/images/private-dining.jpg"
        imageAlt="Guests toasting over a brass charcoal tabletop grill in private dining"
        reverse
        buttons={[{ label: 'Book an Event', to: '/events' }]}
      />
      <FeastParallaxSection />
      <PressGridSection />
      <VisitUsSection onOpenReserve={(slug) => onOpenReserve(slug)} />
    </>
  );
};
