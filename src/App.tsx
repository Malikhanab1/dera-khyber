import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { ReservationModal } from './components/ReservationModal';
import { HomePage } from './pages/HomePage';
import { LocationsHubPage } from './pages/LocationsHubPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { MenusPage } from './pages/MenusPage';
import { EventsPage } from './pages/EventsPage';
import { WhatsNewPage } from './pages/WhatsNewPage';
import { PressPage } from './pages/PressPage';
import { OurTeamPage } from './pages/OurTeamPage';
import { EduKhyberPage } from './pages/EduKhyberPage';
import { CareersPage } from './pages/CareersPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveLoc, setReserveLoc] = useState('islamabad');

  const handleOpenReserve = (slug = 'islamabad') => {
    setReserveLoc(slug);
    setReserveOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="page-shell">
          {/* Continuous Vertical Gold Outer Frame Rails (Desktop > 991px) */}
          <div className="frame-rail frame-rail--left" aria-hidden="true" />
          <div className="frame-rail frame-rail--right" aria-hidden="true" />

          <Navbar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage onOpenReserve={handleOpenReserve} />} />
              <Route path="/our-locations" element={<LocationsHubPage onOpenReserve={handleOpenReserve} />} />
              <Route path="/locations/:slug" element={<LocationDetailPage onOpenReserve={handleOpenReserve} />} />
              <Route path="/menus/:slug" element={<MenusPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/whatsnew" element={<WhatsNewPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/ourteam" element={<OurTeamPage />} />
              <Route path="/edukhyber" element={<EduKhyberPage />} />
              <Route path="/educotetion" element={<EduKhyberPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<HomePage onOpenReserve={handleOpenReserve} />} />
            </Routes>
          </main>

          <Footer />
          <CookieBanner />
          <ReservationModal
            open={reserveOpen}
            onClose={() => setReserveOpen(false)}
            defaultLocation={reserveLoc}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
