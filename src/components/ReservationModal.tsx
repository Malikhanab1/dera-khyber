import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Calendar, Users, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/siteData';
import { getLocalTodayISO } from '../lib/dates';
import { submitReservation } from '../lib/submissions';
import { KhyberEmblem } from './Ornaments';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  defaultLocation?: string;
}

const TIME_SLOTS = ['12:00 PM', '1:30 PM', '5:30 PM', '6:30 PM', '7:30 PM', '8:15 PM', '8:45 PM'];

export const ReservationModal: React.FC<ReservationModalProps> = ({
  open,
  onClose,
  defaultLocation = 'columbus',
}) => {
  const [city, setCity] = useState(defaultLocation);

  useEffect(() => {
    if (open && defaultLocation) {
      setCity(defaultLocation);
    }
  }, [open, defaultLocation]);
  const today = getLocalTodayISO();
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('7:30 PM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const selectedLoc = LOCATIONS.find((l) => l.slug === city) || LOCATIONS[0];

  const resetAndClose = () => {
    setConfirmed(false);
    setError('');
    setRefCode(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      dialogRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetAndClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocused?.focus?.();
    };
  }, [open]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setError('');
    setSubmitting(true);
    const res = await submitReservation({
      name: name.trim(),
      phone: phone.trim() || undefined,
      date,
      time,
      guests: Number(guests),
      location: selectedLoc.displayName,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not submit reservation.');
      return;
    }
    setRefCode(res.referenceCode || null);
    setDemoMode(res.mode === 'demo');
    setConfirmed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.84)',
            backdropFilter: 'blur(6px)',
            zIndex: 250,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Your Table"
            ref={dialogRef}
            tabIndex={-1}
            style={{
              width: '100%',
              maxWidth: '560px',
              background: '#080706',
              border: '1px solid var(--gold)',
              padding: '6px',
              position: 'relative',
              outline: 'none',
            }}
          >
            <div style={{ border: '1px solid rgba(182,127,48,0.65)', padding: '2.2rem 2rem', position: 'relative' }}>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close reservation dialog"
                style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--gold-light)' }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '1.6rem' }}>
                <KhyberEmblem size={42} color="var(--gold)" bgColor="#000" />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', margin: '0.75rem 0 0.25rem', color: 'var(--text-cream)' }}>
                  {confirmed ? 'Table Reserved' : 'Reserve Your Table'}
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-cream-muted)', margin: 0 }}>
                  {selectedLoc.displayName} · {selectedLoc.neighborhood}
                </p>
              </div>

              {confirmed ? (
                <div style={{ textAlign: 'center', padding: '1rem 0 0.5rem' }}>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      margin: '0 auto 1rem',
                      borderRadius: '50%',
                      border: '1px solid var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    <Check size={24} />
                  </div>
                  <p style={{ fontSize: '1.05rem', color: 'var(--text-cream)', marginBottom: '0.4rem' }}>
                    We look forward to hosting you, <strong>{name}</strong>.
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-cream-muted)', marginBottom: '0.6rem' }}>
                    {guests} Guests · {date} at {time} · {selectedLoc.shortName}
                    {refCode ? ` · REF: ${refCode}` : ''}
                  </p>
                  {demoMode && (
                    <p style={{ fontSize: '0.78rem', color: 'var(--gold-light)', marginBottom: '1.2rem' }}>
                      Demo preview — call (614) 275-2022 to finalize your table with the restaurant.
                    </p>
                  )}
                  <button type="button" onClick={resetAndClose} className="btn-cream" style={{ width: '100%', marginTop: demoMode ? 0 : '1rem' }}>
                    Return to Dera Khyber
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <MapPin size={12} /> Location
                      </span>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{
                          background: '#000',
                          border: '1px solid rgba(182,127,48,0.55)',
                          color: 'var(--text-cream)',
                          padding: '0.72rem 0.85rem',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.9rem',
                        }}
                      >
                        {LOCATIONS.map((loc) => (
                          <option key={loc.slug} value={loc.slug}>
                            {loc.shortName}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Users size={12} /> Guests
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        style={{
                          background: '#000',
                          border: '1px solid rgba(182,127,48,0.55)',
                          color: 'var(--text-cream)',
                          padding: '0.72rem 0.85rem',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.9rem',
                        }}
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold-light)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={12} /> Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => setDate(e.target.value)}
                      style={{
                        background: '#000',
                        border: '1px solid rgba(182,127,48,0.55)',
                        color: 'var(--text-cream)',
                        padding: '0.72rem 0.85rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9rem',
                        colorScheme: 'dark',
                      }}
                    />
                  </label>

                  <div>
                    <span style={{ display: 'block', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '0.45rem' }}>
                      Preferred Seating
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          style={{
                            padding: '0.48rem 0.85rem',
                            fontSize: '0.82rem',
                            border: '1px solid var(--gold)',
                            background: time === slot ? 'var(--gold)' : 'transparent',
                            color: time === slot ? '#000' : 'var(--text-cream)',
                          }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      style={{
                        background: '#000',
                        border: '1px solid rgba(182,127,48,0.55)',
                        color: 'var(--text-cream)',
                        padding: '0.72rem 0.85rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9rem',
                      }}
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone (Optional)"
                      style={{
                        background: '#000',
                        border: '1px solid rgba(182,127,48,0.55)',
                        color: 'var(--text-cream)',
                        padding: '0.72rem 0.85rem',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9rem',
                      }}
                    />
                  </div>

                  {error && (
                    <p style={{ color: '#e67c73', fontSize: '0.84rem', margin: 0 }}>{error}</p>
                  )}

                  <button type="submit" disabled={submitting} className="btn-cream" style={{ width: '100%', marginTop: '0.4rem', opacity: submitting ? 0.7 : 1 }}>
                    {submitting ? 'Sending Request…' : 'Confirm Reservation'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
