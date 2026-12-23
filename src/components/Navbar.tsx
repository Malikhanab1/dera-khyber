import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Instagram, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerFretwork, KhyberEmblem } from './Ornaments';

interface DropdownItem {
  label: string;
  to: string;
  indented?: boolean;
}

const MENU_ITEMS: DropdownItem[] = [
  { label: 'Islamabad', to: '/menus/islamabad' },
  { label: 'Tahkhana', to: '/menus/tahkhana', indented: true },
  { label: 'Peshawar', to: '/menus/peshawar' },
  { label: 'Lahore', to: '/menus/lahore' },
  { label: 'Karachi', to: '/menus/karachi' },
  { label: 'Dubai DIFC', to: '/menus/dubai' },
];

const LOCATION_ITEMS: DropdownItem[] = [
  { label: 'All Locations', to: '/our-locations' },
  { label: 'Islamabad', to: '/locations/islamabad' },
  { label: 'Tahkhana', to: '/locations/tahkhana', indented: true },
  { label: 'Peshawar', to: '/locations/peshawar' },
  { label: 'Lahore', to: '/locations/lahore' },
  { label: 'Karachi', to: '/locations/karachi' },
  { label: 'Dubai DIFC', to: '/locations/dubai' },
];

const ABOUT_ITEMS: DropdownItem[] = [
  { label: 'Careers', to: '/careers' },
  { label: 'Team', to: '/ourteam' },
  { label: 'EduKhyber', to: '/educotetion' },
  { label: 'Press', to: '/press' },
  { label: "What's New", to: '/whatsnew' },
  { label: 'Gift Cards', to: '/our-locations' },
];

const ORDER_ITEMS: DropdownItem[] = [
  { label: 'Islamabad Delivery', to: '/menus/islamabad' },
  { label: 'Lahore Delivery', to: '/menus/lahore' },
  { label: 'Khyber Spice Box', to: '/menus/peshawar' },
];

export const Navbar: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const toggleDropdown = (key: string) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const renderDesktopDropdown = (key: string, items: DropdownItem[], alignRight = false) => (
    <AnimatePresence>
      {openDropdown === key && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={`nav-dropdown-panel ${alignRight ? 'nav-dropdown-panel--right' : ''}`}
        >
          {items.map((item) => (
            <Link
              key={`${key}-${item.label}`}
              to={item.to}
              className={`nav-dropdown-link ${item.indented ? 'nav-dropdown-link--indented' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header ref={navRef} className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        {/* Full-width architectural top & bottom gold rules */}
        <div className="site-header__top-line" />
        <div className="site-header__bottom-line" />

        {/* Corner Fretwork Lattice (top-left & top-right of inner frame) */}
        <div
          style={{
            position: 'absolute',
            top: '24px',
            left: 'var(--frame-inset)',
            pointerEvents: 'none',
            zIndex: 8,
          }}
          className="desktop-only-fret"
        >
          <CornerFretwork position="tl" size={38} />
        </div>
        <div
          style={{
            position: 'absolute',
            top: '24px',
            right: 'var(--frame-inset)',
            pointerEvents: 'none',
            zIndex: 8,
          }}
          className="desktop-only-fret"
        >
          <CornerFretwork position="tr" size={38} />
        </div>

        {/* Center Top Overlapping Rosette Emblem */}
        <Link to="/" className="nav-emblem-center" aria-label="Dera Khyber Home">
          <KhyberEmblem size={58} color="#b67f30" bgColor="#000000" animated />
        </Link>

        {/* Desktop Nav Grid */}
        <motion.div
          className="site-header__inner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          {/* Left Cluster */}
          <nav className="site-header__nav-left" aria-label="Primary left navigation">
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className={`nav-link-item ${openDropdown === 'menus' ? 'is-open is-active' : ''}`}
                onClick={() => toggleDropdown('menus')}
                aria-expanded={openDropdown === 'menus'}
              >
                Menus <ChevronDown size={13} strokeWidth={1.5} />
              </button>
              {renderDesktopDropdown('menus', MENU_ITEMS)}
            </div>

            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className={`nav-link-item ${openDropdown === 'locations' ? 'is-open is-active' : ''}`}
                onClick={() => toggleDropdown('locations')}
                aria-expanded={openDropdown === 'locations'}
              >
                Locations <ChevronDown size={13} strokeWidth={1.5} />
              </button>
              {renderDesktopDropdown('locations', LOCATION_ITEMS)}
            </div>

            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className={`nav-link-item ${openDropdown === 'about' ? 'is-open is-active' : ''}`}
                onClick={() => toggleDropdown('about')}
                aria-expanded={openDropdown === 'about'}
              >
                About Us <ChevronDown size={13} strokeWidth={1.5} />
              </button>
              {renderDesktopDropdown('about', ABOUT_ITEMS)}
            </div>
          </nav>

          {/* Spacer for centered BOOK A TABLE plaque */}
          <div style={{ width: '195px' }} />

          {/* Right Cluster */}
          <nav className="site-header__nav-right" aria-label="Primary right navigation">
            <Link to="/events" className="nav-link-item">
              Groups &amp; Events
            </Link>
            <Link to="/whatsnew" className="nav-link-item">
              What&apos;s New
            </Link>
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className={`nav-link-item ${openDropdown === 'order' ? 'is-open is-active' : ''}`}
                onClick={() => toggleDropdown('order')}
                aria-expanded={openDropdown === 'order'}
              >
                Order Online <ChevronDown size={13} strokeWidth={1.5} />
              </button>
              {renderDesktopDropdown('order', ORDER_ITEMS, true)}
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="nav-link-item"
              style={{ paddingLeft: '0.2rem' }}
            >
              <Instagram size={17} strokeWidth={1.6} />
            </a>
          </nav>
        </motion.div>

        {/* Straddling Centered Notched BOOK A TABLE Plaque */}
        <div className="book-plaque-wrap">
          <Link to="/our-locations" className="notched-plaque book-plaque">
            <span className="notched-plaque__dot notched-plaque__dot--tl" />
            <span className="notched-plaque__dot notched-plaque__dot--tr" />
            <span className="notched-plaque__dot notched-plaque__dot--bl" />
            <span className="notched-plaque__dot notched-plaque__dot--br" />
            Book a Table
          </Link>
        </div>

        {/* Mobile Header Bar */}
        <div className="mobile-header-bar">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '54px',
              height: '54px',
            }}
          >
            <KhyberEmblem size={54} color="#b67f30" bgColor="#000" />
            <Menu
              size={20}
              color="#efe8db"
              style={{ position: 'absolute', background: '#000', padding: '1px', borderRadius: '50%' }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Sticky Bottom BOOK A TABLE Bar */}
      <div className="mobile-book-bar">
        <Link to="/our-locations">Book a Table</Link>
      </div>

      {/* Full-Screen Arched Gold Temple Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: '#000',
              zIndex: 200,
              padding: '16px',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                minHeight: 'calc(100vh - 32px)',
                border: '1px solid var(--gold)',
                padding: '6px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  minHeight: 'calc(100vh - 46px)',
                  border: '1px solid var(--gold)',
                  padding: '2.5rem 1.5rem 3rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0 }}>
                  <CornerFretwork position="tl" size={26} />
                </div>
                <div style={{ position: 'absolute', top: 0, right: 0 }}>
                  <CornerFretwork position="tr" size={26} />
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
                  <CornerFretwork position="bl" size={26} />
                </div>
                <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
                  <CornerFretwork position="br" size={26} />
                </div>

                {/* Close Rosette Button */}
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  style={{ position: 'relative', marginBottom: '2.2rem' }}
                >
                  <KhyberEmblem size={56} color="#b67f30" bgColor="#000" />
                  <X
                    size={18}
                    color="#efe8db"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      background: '#000',
                      borderRadius: '50%',
                    }}
                  />
                </button>

                <nav style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.15rem' }}>
                  <Link
                    to="/"
                    style={{ fontSize: '1.1rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}
                  >
                    Home
                  </Link>

                  {[
                    { key: 'menus', title: 'Menus', items: MENU_ITEMS },
                    { key: 'locations', title: 'Locations', items: LOCATION_ITEMS },
                    { key: 'about', title: 'About Us', items: ABOUT_ITEMS },
                    { key: 'order', title: 'Order Online', items: ORDER_ITEMS },
                  ].map((group) => (
                    <div key={group.key} style={{ width: '100%', textAlign: 'center' }}>
                      <button
                        type="button"
                        onClick={() => setMobileSection((s) => (s === group.key ? null : group.key))}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '1.1rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: mobileSection === group.key ? 'var(--gold-bright)' : 'var(--text-cream)',
                        }}
                      >
                        {group.title}
                        <ChevronDown
                          size={15}
                          style={{
                            transform: mobileSection === group.key ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileSection === group.key && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.7rem' }}
                          >
                            {group.items.map((item) => (
                              <Link
                                key={item.label}
                                to={item.to}
                                style={{
                                  fontSize: '0.92rem',
                                  letterSpacing: '0.1em',
                                  textTransform: 'uppercase',
                                  color: 'var(--text-cream-muted)',
                                }}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}

                  <Link
                    to="/events"
                    style={{ fontSize: '1.1rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}
                  >
                    Groups &amp; Events
                  </Link>
                  <Link
                    to="/whatsnew"
                    style={{ fontSize: '1.1rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}
                  >
                    What&apos;s New
                  </Link>

                  <div style={{ marginTop: '1.5rem' }}>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                      <Instagram size={22} color="#b67f30" />
                    </a>
                  </div>
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 991px) {
          .desktop-only-fret {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};
