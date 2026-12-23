import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { AboutMantraSection } from '../components/home/AboutMantraSection';
import { LocationsGridSection } from '../components/home/LocationsGridSection';
import { WhatsNewCarousel } from '../components/home/WhatsNewCarousel';
import { ExperienceTabsSection } from '../components/home/ExperienceTabsSection';
import { SplitFeatureSection } from '../components/home/SplitFeatureSection';
import { SocialHubSection } from '../components/home/SocialHubSection';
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
        title="Now Open in Columbus"
        description="Step inside our emerald-green velvet booths on Industrial Mile Rd — serving traditional Pakistani & Indian favorites, fresh tandoori naan, and warm family hospitality every day from 11:00 AM to 9:30 PM."
        image="/images/careers-team.jpg"
        imageAlt="Dera Khyber Columbus hospitality team"
        buttons={[
          { label: 'Our Story', to: '/about' },
          { label: 'Explore Menu', to: '/menu' },
        ]}
      />
      <SplitFeatureSection
        title="Catering & Group Dining"
        description="Hosting a family celebration, wedding, Eid dinner, or office lunch in Columbus? Order fresh catering trays of Chicken Karahi, Goat Biryani, BBQ skewers, appetizers, and naan."
        image="/images/private-dining.jpg"
        imageAlt="Dera Khyber catering trays and family celebration table"
        reverse
        buttons={[{ label: 'Order Catering', to: '/events' }]}
      />
      <FeastParallaxSection />
      <SocialHubSection />
      <PressGridSection />
      <VisitUsSection onOpenReserve={(slug) => onOpenReserve(slug)} />
    </>
  );
};
