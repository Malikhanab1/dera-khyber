import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { submitNewsletter } from '../lib/submissions';

interface NewsletterBarProps {
  prompt?: string;
  compact?: boolean;
}

const LOCATION_OPTIONS = ['Dine-In', 'Takeout', 'Catering', 'Weekend Specials'];

export const NewsletterBar: React.FC<NewsletterBarProps> = ({
  prompt = 'Love authentic Pakistani BBQ, fresh tandoori naan, and rich Nihari? Join our Columbus list for specials, catering deals, and opening-week updates.',
  compact = false,
}) => {
  const [email, setEmail] = useState('');
  const [selectedLoc, setSelectedLoc] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [error, setError] = useState('');
  const comboRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (comboRef.current && !comboRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    const res = await submitNewsletter({
      email: email.trim(),
      preference: selectedLoc || undefined,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not subscribe. Please try again.');
      return;
    }
    setDemoMode(res.mode === 'demo');
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSelectedLoc('');
    }, 300);
  };

  return (
    <div style={{ width: '100%', maxWidth: compact ? '100%' : '980px', margin: '0 auto', textAlign: 'center' }}>
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: compact ? '0.95rem' : '1.08rem',
          color: 'var(--text-cream)',
          margin: '0 auto 1.65rem',
          maxWidth: '580px',
          lineHeight: 1.55,
        }}
      >
        {prompt}
      </p>

      <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto auto',
            border: '1px solid var(--gold)',
            background: 'linear-gradient(90deg, rgba(182, 127, 48, 0.24) 0%, rgba(182, 127, 48, 0.05) 48%, #000000 100%)',
            minHeight: '54px',
          }}
          className="newsletter-form-grid"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
              if (error) setError('');
            }}
            placeholder="Enter Email Address"
            aria-label="Enter Email Address"
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-cream)',
              fontFamily: 'var(--font-display)',
              fontSize: '0.95rem',
              padding: '0.95rem 1.35rem',
              minWidth: 0,
            }}
          />

          {/* Custom Combobox Location Picker */}
          <div ref={comboRef} style={{ position: 'relative', borderLeft: '1px solid rgba(194,138,54,0.55)' }}>
            <button
              type="button"
              role="combobox"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((v) => !v)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
                height: '100%',
                minWidth: '175px',
                padding: '0.9rem 1.2rem',
                fontSize: '0.9rem',
                color: selectedLoc ? 'var(--text-cream)' : 'var(--text-cream-muted)',
              }}
            >
              <span>{selectedLoc || 'Select preference'}</span>
              <ChevronDown
                size={15}
                color="var(--gold)"
                style={{
                  transform: dropdownOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.25s ease',
                }}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  role="listbox"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: -1,
                    right: -1,
                    margin: 0,
                    padding: '0.35rem 0',
                    listStyle: 'none',
                    background: '#050403',
                    border: '1px solid var(--gold)',
                    zIndex: 40,
                    textAlign: 'left',
                  }}
                >
                  {LOCATION_OPTIONS.map((loc) => (
                    <li key={loc} role="option" aria-selected={selectedLoc === loc}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLoc(loc);
                          setDropdownOpen(false);
                        }}
                        style={{
                          width: '100%',
                          padding: '0.58rem 1.15rem',
                          textAlign: 'left',
                          fontSize: '0.88rem',
                          color: selectedLoc === loc ? 'var(--gold-bright)' : 'var(--text-cream)',
                          background: selectedLoc === loc ? 'rgba(182,127,48,0.18)' : 'transparent',
                        }}
                      >
                        {loc}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-ochre"
            style={{
              minWidth: '148px',
              borderTop: 'none',
              borderRight: 'none',
              borderBottom: 'none',
              borderLeft: '1px solid var(--gold)',
              opacity: submitting ? 0.72 : 1,
            }}
          >
            {submitted ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Check size={16} /> Joined
              </span>
            ) : submitting ? (
              'Joining…'
            ) : (
              'Sign Up'
            )}
          </button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ color: '#e67c73', fontSize: '0.84rem', marginTop: '0.65rem' }}
            >
              {error}
            </motion.p>
          )}
          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ color: 'var(--gold-bright)', fontSize: '0.86rem', marginTop: '0.65rem' }}
            >
              {demoMode
                ? 'Demo preview — newsletter backend not yet connected.'
                : 'Welcome to the table. You are subscribed to Dera Khyber updates.'}
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      <style>{`
        @media (max-width: 720px) {
          .newsletter-form-grid {
            grid-template-columns: 1fr !important;
          }
          .newsletter-form-grid > div {
            border-left: none !important;
            border-top: 1px solid rgba(182,127,48,0.45);
          }
          .newsletter-form-grid > button[type="submit"] {
            border-left: none !important;
            border-top: 1px solid var(--gold) !important;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};
