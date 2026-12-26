import React, { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Phone, Check, Printer, ChevronDown, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { getLocalTodayISO } from '../lib/dates';
import { submitReservation } from '../lib/submissions';
import { KhyberEmblem, CornerFretwork, DottedEmblemDivider } from '../components/Ornaments';

const LocationMap = lazy(() => import('../components/LocationMap').then((m) => ({ default: m.LocationMap })));

const SEATING_OPTIONS = [
  { id: 'emerald-booth', title: 'Emerald Booths', desc: 'Plush tufted green velvet booths for 2–6 guests', icon: '✦' },
  { id: 'family-table', title: 'Family Table', desc: 'Spacious table ideal for shared platters & feasts', icon: '◆' },
  { id: 'tandoor-view', title: 'Main Dining Room', desc: 'Warm gold pendants near the aromatic grill pass', icon: '🔥' },
  { id: 'group-dining', title: 'Large Group / Event', desc: 'Custom setup for 8–20+ guests & celebrations', icon: '♛' },
];

const TIME_SLOTS = [
  '11:30 AM', '12:15 PM', '1:00 PM', '2:00 PM',
  '5:00 PM', '5:45 PM', '6:30 PM', '7:15 PM',
  '8:00 PM', '8:45 PM',
];

const OCCASIONS = ['Casual Dining', 'Family Dinner', 'Birthday', 'Anniversary', 'Business Lunch', 'Eid / Celebration'];

const POLICIES = [
  { q: 'Reservation Holding Window', a: 'We gladly hold tables for 15 minutes past your requested time. Running late? Call us directly at (614) 275-2022.' },
  { q: 'Large Groups & Family Tables', a: 'For parties of 10 or more, feel free to reserve here or call ahead so our kitchen can prepare fresh catering-style platters together.' },
  { q: 'Dietary & Spice Preferences', a: 'Every dish can be prepared mild, medium, or traditional spicy upon request. Vegetarian favorites include Chana Chaat, Pakora, Aloo Tikki, and Naan.' },
  { q: 'Parking & Arrival', a: 'Free convenient parking is available right outside our storefront at 425 Industrial Mile Rd, Columbus, OH 43228.' },
];

export const ReservationsPage: React.FC = () => {
  const today = getLocalTodayISO();
  const [seating, setSeating] = useState('emerald-booth');
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('7:15 PM');
  const [occasion, setOccasion] = useState('Family Dinner');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [openPolicy, setOpenPolicy] = useState<number | null>(0);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [demoMode, setDemoMode] = useState(false);

  const selectedSeating = SEATING_OPTIONS.find((s) => s.id === seating) || SEATING_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;
    setSubmitError('');
    setSubmitting(true);
    const res = await submitReservation({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      date,
      time,
      guests,
      location: 'COLUMBUS, OH',
      seating: selectedSeating.title,
      occasion,
      notes: notes.trim() || undefined,
    });
    setSubmitting(false);
    if (!res.ok) {
      setSubmitError(res.error || 'Could not submit request. Please call (614) 275-2022.');
      return;
    }
    setDemoMode(res.mode === 'demo');
    setConfirmationCode(res.referenceCode || 'DK-0000');
  };

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      {/* Cinematic Hero */}
      <section className="stroke-full" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          className="inner-frame"
          style={{
            position: 'relative',
            minHeight: '420px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '5rem 2rem',
            overflow: 'hidden',
          }}
        >
          <motion.img
            src="/images/private-dining.jpg"
            alt="Dera Khyber Columbus reservation dining room"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.36)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(30,77,46,0.38) 0%, rgba(0,0,0,0.75) 75%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '760px' }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              style={{ display: 'inline-flex', marginBottom: '1.1rem' }}
            >
              <KhyberEmblem size={56} color="var(--gold-light)" bgColor="#000" animated />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
                margin: '0 0 0.6rem',
              }}
            >
              Columbus, OH · Open Daily 11 AM – 9:30 PM
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.2vw, 4.4rem)',
                margin: '0 0 0.75rem',
                fontWeight: 400,
                color: '#efe8db',
              }}
            >
              Reserve Your Table
            </motion.h1>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', color: 'rgba(239,232,219,0.85)', margin: 0 }}>
              <span dir="rtl" lang="ur" style={{ color: 'var(--gold-bright)', marginRight: '0.6rem' }}>میز محفوظ کروائیں</span>
              · Unwind inside our emerald booths over sizzling BBQ &amp; fresh tandoori naan
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Booking Studio */}
      <section className="stroke-full" style={{ padding: '4.5rem 0 5.5rem' }}>
        <div
          className="inner-frame res-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.9fr',
            gap: '2.5rem',
            padding: '0 3rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Double-Bordered Reservation Studio / Confirmation Ticket */}
          <div style={{ position: 'relative', border: '1px solid var(--gold)', padding: '7px', background: '#050403' }}>
            <div style={{ border: '1px solid rgba(182,127,48,0.55)', padding: 'clamp(1.75rem, 3.5vw, 3rem)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 0, left: 0 }}><CornerFretwork position="tl" size={24} /></div>
              <div style={{ position: 'absolute', top: 0, right: 0 }}><CornerFretwork position="tr" size={24} /></div>
              <div style={{ position: 'absolute', bottom: 0, left: 0 }}><CornerFretwork position="bl" size={24} /></div>
              <div style={{ position: 'absolute', bottom: 0, right: 0 }}><CornerFretwork position="br" size={24} /></div>

              <AnimatePresence mode="wait">
                {confirmationCode ? (
                  <motion.div
                    key="confirmed-ticket"
                    initial={{ opacity: 0, scale: 0.95, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      background: 'var(--bg-cream)',
                      color: '#141210',
                      padding: '2.6rem 2.2rem',
                      textAlign: 'center',
                      border: '2px solid #1e4d2e',
                      position: 'relative',
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.12 }}
                      style={{
                        width: '62px',
                        height: '62px',
                        margin: '0 auto 1.1rem',
                        borderRadius: '50%',
                        background: '#1e4d2e',
                        color: '#efe8db',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={28} />
                    </motion.div>
                    <span style={{ fontSize: '0.76rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#825711' }}>
                      Reservation Request Confirmed
                    </span>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', margin: '0.45rem 0', color: '#000', fontWeight: 400 }}>
                      We Look Forward to Hosting You
                    </h2>
                    <div
                      style={{
                        display: 'inline-block',
                        border: '1px dashed var(--gold)',
                        padding: '0.45rem 1.3rem',
                        margin: '0.8rem 0 1.6rem',
                        fontFamily: 'var(--font-sans)',
                        letterSpacing: '0.2em',
                        fontSize: '0.96rem',
                        color: '#1e4d2e',
                        fontWeight: 700,
                      }}
                    >
                      REF: {confirmationCode}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', textAlign: 'left', borderTop: '1px dotted var(--gold)', borderBottom: '1px dotted var(--gold)', padding: '1.3rem 0', marginBottom: '1.8rem', fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                      <div><strong style={{ color: '#6b470c' }}>Guest:</strong> {name}</div>
                      <div><strong style={{ color: '#6b470c' }}>Party:</strong> {guests} {guests === 1 ? 'Guest' : 'Guests'}</div>
                      <div><strong style={{ color: '#6b470c' }}>Date:</strong> {date}</div>
                      <div><strong style={{ color: '#6b470c' }}>Time:</strong> {time}</div>
                      <div><strong style={{ color: '#6b470c' }}>Seating:</strong> {selectedSeating.title}</div>
                      <div><strong style={{ color: '#6b470c' }}>Occasion:</strong> {occasion}</div>
                    </div>

                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: '#3b3328', marginBottom: '1.2rem' }}>
                      {BUSINESS_INFO.fullAddress} · Questions? Call <a href={BUSINESS_INFO.phoneHref} style={{ color: '#1e4d2e', textDecoration: 'underline' }}>{BUSINESS_INFO.phone}</a>
                    </p>
                    {demoMode && (
                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.94rem', color: '#6b470c', marginBottom: '1.4rem' }}>
                        Demo preview — online booking backend is not yet connected. Please call {BUSINESS_INFO.phone} to confirm your table.
                      </p>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
                      <button type="button" onClick={() => window.print()} className="btn-ochre" style={{ gap: '0.45rem' }}>
                        <Printer size={15} /> Print Pass
                      </button>
                      <button type="button" onClick={() => setConfirmationCode(null)} className="btn-gold-outline" style={{ background: '#000' }}>
                        Modify / New Booking
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.9rem' }}
                  >
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', margin: '0 0 0.35rem', fontWeight: 400 }}>
                        Book Your Table
                      </h2>
                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: 'var(--text-cream-muted)', margin: 0 }}>
                        Instant request confirmation · No booking fees
                      </p>
                    </div>

                    {/* Step 1: Seating Style Cards */}
                    <div>
                      <span className="res-label">1. Select Seating Experience</span>
                      <div className="seating-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.8rem' }}>
                        {SEATING_OPTIONS.map((opt) => {
                          const active = seating === opt.id;
                          return (
                            <motion.button
                              key={opt.id}
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSeating(opt.id)}
                              style={{
                                textAlign: 'left',
                                padding: '1rem 1.15rem',
                                border: `1px solid ${active ? 'var(--gold-light)' : 'rgba(182,127,48,0.35)'}`,
                                background: active ? 'linear-gradient(135deg, rgba(30,77,46,0.45), rgba(182,127,48,0.18))' : '#000',
                                transition: 'border-color 0.25s ease, background 0.25s ease',
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.28rem' }}>
                                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: active ? '#efe8db' : 'var(--text-cream)' }}>
                                  {opt.title}
                                </span>
                                <span style={{ color: 'var(--gold-light)', fontSize: '0.9rem' }}>{opt.icon}</span>
                              </div>
                              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.92rem', color: 'var(--text-cream-muted)', margin: 0 }}>
                                {opt.desc}
                              </p>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Party Size & Date */}
                    <div className="res-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.1rem' }}>
                      <div>
                        <span className="res-label"><Users size={13} /> 2. Party Size</span>
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(182,127,48,0.55)', background: '#000' }}>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            aria-label="Decrease guests"
                            style={{ width: '48px', height: '48px', fontSize: '1.3rem', color: 'var(--gold-light)', borderRight: '1px solid rgba(182,127,48,0.35)' }}
                          >
                            −
                          </button>
                          <div style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                            {guests} {guests === 1 ? 'Guest' : 'Guests'}
                          </div>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(20, g + 1))}
                            aria-label="Increase guests"
                            style={{ width: '48px', height: '48px', fontSize: '1.3rem', color: 'var(--gold-light)', borderLeft: '1px solid rgba(182,127,48,0.35)' }}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <label style={{ display: 'block' }}>
                        <span className="res-label"><Calendar size={13} /> 3. Preferred Date</span>
                        <input
                          type="date"
                          required
                          min={today}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="res-input"
                          style={{ colorScheme: 'dark' }}
                        />
                      </label>
                    </div>

                    {/* Step 3: Time Pills */}
                    <div>
                      <span className="res-label"><Clock size={13} /> 4. Select Seating Time</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                        {TIME_SLOTS.map((slot) => {
                          const active = time === slot;
                          return (
                            <motion.button
                              key={slot}
                              type="button"
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setTime(slot)}
                              style={{
                                position: 'relative',
                                padding: '0.58rem 1rem',
                                fontSize: '0.84rem',
                                border: `1px solid ${active ? 'var(--gold-light)' : 'rgba(182,127,48,0.4)'}`,
                                background: active ? 'var(--gold)' : 'transparent',
                                color: active ? '#000' : 'var(--text-cream)',
                                fontWeight: active ? 600 : 400,
                                transition: 'all 0.22s ease',
                              }}
                            >
                              {slot}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 4: Occasion */}
                    <div>
                      <span className="res-label"><Sparkles size={13} /> 5. Occasion</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {OCCASIONS.map((occ) => (
                          <button
                            key={occ}
                            type="button"
                            onClick={() => setOccasion(occ)}
                            style={{
                              padding: '0.45rem 0.9rem',
                              fontSize: '0.8rem',
                              letterSpacing: '0.06em',
                              border: `1px solid ${occasion === occ ? '#58a871' : 'rgba(182,127,48,0.3)'}`,
                              background: occasion === occ ? 'rgba(30,77,46,0.55)' : 'transparent',
                              color: occasion === occ ? '#efe8db' : 'var(--text-cream-muted)',
                            }}
                          >
                            {occ}
                          </button>
                        ))}
                      </div>
                    </div>

                    <DottedEmblemDivider color="var(--gold)" emblemSize={26} />

                    {/* Guest Details */}
                    <div className="res-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <input
                        required
                        type="text"
                        placeholder="Full Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="res-input"
                      />
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number *"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="res-input"
                      />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address (Optional for confirmation)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="res-input"
                    />
                    <textarea
                      rows={3}
                      placeholder="Special requests, spice level, high chair, or celebration note..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="res-input"
                      style={{ resize: 'vertical' }}
                    />

                    {submitError && (
                      <p style={{ color: '#e67c73', fontSize: '0.88rem', margin: 0 }}>{submitError}</p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-cream"
                      style={{ width: '100%', padding: '1.1rem', fontSize: '0.96rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: submitting ? 0.7 : 1 }}
                    >
                      {submitting ? 'Sending Request…' : 'Confirm Table Request'}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Sidebar: Address, Hours, Vector Map & Policies */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            <div style={{ border: '1px solid var(--gold)', background: '#070605', overflow: 'hidden' }}>
              <div style={{ height: '270px' }}>
                <Suspense fallback={<div style={{ width: '100%', height: '100%', background: '#050504' }} />}>
                  <LocationMap
                    locationName="Columbus, OH"
                    streetLabelA="Industrial Mile Rd"
                    streetLabelB="Georgesville Rd"
                    landmark="West Columbus · 43228"
                    accentColor="#1e4d2e"
                    pinX={52}
                    pinY={48}
                  />
                </Suspense>
              </div>
              <div style={{ padding: '1.8rem 1.8rem 2rem', borderTop: '1px solid var(--gold)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '0 0 1rem', fontWeight: 400 }}>
                  Dera Khyber Columbus
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
                  <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--gold-light)' }}>
                    <MapPin size={18} style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{BUSINESS_INFO.fullAddress}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <Phone size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <a href={BUSINESS_INFO.phoneHref} style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>{BUSINESS_INFO.phone}</a>
                  </div>
                  <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--text-cream-muted)' }}>
                    <Clock size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>Daily 11:00 AM – 9:30 PM<br /><small>(Holiday hours may vary)</small></span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.4rem', flexWrap: 'wrap' }}>
                  <a href={BUSINESS_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold-outline" style={{ flex: 1, padding: '0.72rem 1rem', fontSize: '0.82rem' }}>
                    Get Directions
                  </a>
                  <Link to="/menu" className="btn-cream" style={{ flex: 1, padding: '0.72rem 1rem', fontSize: '0.82rem' }}>
                    View Menu
                  </Link>
                </div>
              </div>
            </div>

            {/* Dining Policies Accordion */}
            <div style={{ border: '1px solid rgba(182,127,48,0.45)', background: '#050403', padding: '1.6rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: '0 0 1rem', fontWeight: 400, color: 'var(--gold-light)' }}>
                Dining Policies &amp; Notes
              </h3>
              {POLICIES.map((p, i) => {
                const open = openPolicy === i;
                return (
                  <div key={p.q} style={{ borderTop: '1px solid rgba(182,127,48,0.28)' }}>
                    <button
                      type="button"
                      onClick={() => setOpenPolicy(open ? null : i)}
                      style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.9rem 0', textAlign: 'left', fontSize: '0.94rem', color: open ? 'var(--gold-bright)' : 'var(--text-cream)' }}
                    >
                      <span>{p.q}</span>
                      <ChevronDown size={15} color="var(--gold)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                    </button>
                    <AnimatePresence>
                      {open && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          style={{ overflow: 'hidden', fontFamily: 'var(--font-serif)', fontSize: '0.98rem', color: 'var(--text-cream-muted)', lineHeight: 1.5, margin: '0 0 0.9rem' }}
                        >
                          {p.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      <style>{`
        .res-label {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.78rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-light);
          margin-bottom: 0.65rem;
        }
        .res-input {
          width: 100%;
          background: #000;
          border: 1px solid rgba(182,127,48,0.55);
          color: var(--text-cream);
          font-family: var(--font-display);
          font-size: 0.95rem;
          padding: 0.85rem 1rem;
          outline: none;
          transition: border-color 0.25s ease;
        }
        .res-input:focus {
          border-color: var(--gold-bright);
        }
        @media (max-width: 1024px) {
          .res-grid { grid-template-columns: 1fr !important; padding: 0 1.25rem !important; }
        }
        @media (max-width: 600px) {
          .seating-grid, .res-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
