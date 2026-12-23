import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { ReservationModal } from './components/ReservationModal';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes to keep initial homepage bundle lean
const LocationsHubPage = lazy(() => import('./pages/LocationsHubPage').then((m) => ({ default: m.LocationsHubPage })));
const LocationDetailPage = lazy(() => import('./pages/LocationDetailPage').then((m) => ({ default: m.LocationDetailPage })));
const MenusPage = lazy(() => import('./pages/MenusPage').then((m) => ({ default: m.MenusPage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const WhatsNewPage = lazy(() => import('./pages/WhatsNewPage').then((m) => ({ default: m.WhatsNewPage })));
const PressPage = lazy(() => import('./pages/PressPage').then((m) => ({ default: m.PressPage })));
const OurTeamPage = lazy(() => import('./pages/OurTeamPage').then((m) => ({ default: m.OurTeamPage })));
const EduKhyberPage = lazy(() => import('./pages/EduKhyberPage').then((m) => ({ default: m.EduKhyberPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div
    style={{
      minHeight: '55vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#b67f30',
      fontFamily: 'var(--font-display)',
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      fontSize: '0.88rem',
    }}
  >
    Loading…
  </div>
);

export const App: React.FC = () => {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveLoc, setReserveLoc] = useState('columbus');

  const handleOpenReserve = (slug = 'columbus') => {
    setReserveLoc(slug);
    setReserveOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="page-shell">
          <div className="frame-rail frame-rail--left" aria-hidden="true" />
          <div className="frame-rail frame-rail--right" aria-hidden="true" />

          <Navbar />

          <main className="main-content">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage onOpenReserve={handleOpenReserve} />} />
                <Route path="/our-locations" element={<LocationsHubPage onOpenReserve={handleOpenReserve} />} />
                <Route path="/locations/:slug" element={<LocationDetailPage onOpenReserve={handleOpenReserve} />} />
                <Route path="/menus/:slug" element={<MenusPage />} />
                <Route path="/menu" element={<MenusPage />} />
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
            </Suspense>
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
