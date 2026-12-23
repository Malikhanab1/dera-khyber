import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('dk_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: 'accept' | 'decline') => {
    localStorage.setItem('dk_cookie_consent', choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Cookie Notice"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            left: '3.2rem',
            maxWidth: '400px',
            width: 'calc(100vw - 3rem)',
            background: 'var(--bg-cream)',
            color: '#141210',
            border: '1px solid var(--gold)',
            padding: '5px',
            zIndex: 140,
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
          }}
          className="cookie-banner-card"
        >
          <div style={{ border: '1px solid var(--gold)', padding: '1.25rem 1.35rem', position: 'relative' }}>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Close cookie banner"
              style={{ position: 'absolute', top: '0.8rem', right: '0.8rem', color: '#3b2c14' }}
            >
              <X size={16} />
            </button>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                margin: '0 0 0.5rem',
                color: '#000',
              }}
            >
              We Value Your Privacy
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.96rem',
                lineHeight: 1.42,
                color: '#2d261d',
                margin: '0 0 1rem',
              }}
            >
              We use essential cookies to enhance your dining reservation experience and understand site visits.{' '}
              <Link to="/privacypolicy" style={{ textDecoration: 'underline', color: '#6b470c' }}>
                Privacy Policy
              </Link>
              .
            </p>
            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={() => handleChoice('accept')}
                style={{
                  flex: 1,
                  background: '#000',
                  color: 'var(--bg-cream)',
                  padding: '0.62rem 1rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  border: '1px solid #000',
                }}
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => handleChoice('decline')}
                style={{
                  flex: 1,
                  background: 'transparent',
                  color: '#000',
                  padding: '0.62rem 1rem',
                  fontSize: '0.8rem',
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--gold)',
                }}
              >
                Decline
              </button>
            </div>
          </div>
          <style>{`
            @media (max-width: 991px) {
              .cookie-banner-card {
                left: 1rem !important;
                bottom: 4.5rem !important;
              }
            }
          `}</style>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
