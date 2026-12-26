import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { ReservationModal } from './components/ReservationModal';
import { SmoothScroll } from './components/SmoothScroll';
import { OpeningCurtain } from './components/OpeningCurtain';
import { PageTransition, ScrollProgressBar } from './components/PageTransition';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes to keep initial homepage bundle lean
const ReservationsPage = lazy(() => import('./pages/ReservationsPage').then((m) => ({ default: m.ReservationsPage })));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage').then((m) => ({ default: m.AboutUsPage })));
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

const RouteFallback: React.FC = () => (
  <div
    style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--gold-light)',
      fontFamily: 'var(--font-display)',
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      fontSize: '0.88rem',
    }}
  >
    Loading…
  </div>
);

const NotFoundPage: React.FC = () => (
  <div
    style={{
      minHeight: '65vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '4rem 2rem',
      background: '#000',
      gap: '1.2rem',
    }}
  >
    <span style={{ fontSize: '0.82rem', letterSpacing: '0.26em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
      404 · Page Not Found
    </span>
    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', margin: 0, fontWeight: 400, color: 'var(--text-cream)' }}>
      This table isn&apos;t set yet
    </h1>
    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-cream-muted)', maxWidth: '460px', margin: 0 }}>
      The page you&apos;re looking for doesn&apos;t exist or has moved.
    </p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center', marginTop: '0.6rem' }}>
      <Link to="/" className="btn-cream">Back to Home</Link>
      <Link to="/menu" className="btn-gold-outline">View Menu</Link>
    </div>
  </div>
);

const AnimatedRoutes: React.FC<{ onOpenReserve: (slug?: string) => void }> = ({ onOpenReserve }) => {
  const location = useLocation();
  return (
    <Suspense fallback={<RouteFallback />}>
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenReserve={onOpenReserve} />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/reserve" element={<ReservationsPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/menu" element={<MenusPage />} />
          <Route path="/menus/:slug" element={<MenusPage />} />
          <Route path="/our-locations" element={<LocationsHubPage onOpenReserve={onOpenReserve} />} />
          <Route path="/locations/:slug" element={<LocationDetailPage onOpenReserve={onOpenReserve} />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/whatsnew" element={<WhatsNewPage />} />
          <Route path="/press" element={<PressPage />} />
          <Route path="/ourteam" element={<OurTeamPage />} />
          <Route path="/edukhyber" element={<EduKhyberPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
    </Suspense>
  );
};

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
        <SmoothScroll>
          <OpeningCurtain />
          <ScrollProgressBar />
          <div className="page-shell">
            <div className="frame-rail frame-rail--left" aria-hidden="true" />
            <div className="frame-rail frame-rail--right" aria-hidden="true" />

            <Navbar />

            <main className="main-content">
              <AnimatedRoutes onOpenReserve={handleOpenReserve} />
            </main>

            <Footer />
            <CookieBanner />
            <ReservationModal
              open={reserveOpen}
              onClose={() => setReserveOpen(false)}
              defaultLocation={reserveLoc}
            />
          </div>
        </SmoothScroll>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
