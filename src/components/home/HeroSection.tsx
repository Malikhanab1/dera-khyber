import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { KhyberEmblem } from '../Ornaments';

/**
 * Cinema-grade Hero Section:
 * 1. Opens with a glowing thin gold ring drawing itself over the grill
 * 2. Illuminates the overhead charcoal grill with floating GPU-light golden ember canvas
 * 3. Reveals the bold luminous DERA [✦] KHYBER lockup, then gracefully dissolves to reveal
 *    the unobstructed grill with a bottom-left replay chip
 * 4. Smooth scroll-linked parallax depth sinks & darkens the grill as you scroll down
 */
export const HeroSection: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const [stage, setStage] = useState<'ring' | 'reveal' | 'grill'>('ring');
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [0.22, 0.78]);

  useEffect(() => {
    const t1 = setTimeout(() => setStage('reveal'), 620);
    const t2 = setTimeout(() => {
      if (!pausedRef.current) setStage('grill');
    }, 4300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Lightweight 60fps floating charcoal ember sparks on <canvas>
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let running = false;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 26;
    const sparks = Array.from({ length: count }, () => ({
      x: width * (0.28 + Math.random() * 0.44),
      y: height * (0.45 + Math.random() * 0.52),
      r: 0.9 + Math.random() * 1.9,
      vy: 0.28 + Math.random() * 0.52,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const tick = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      for (const s of sparks) {
        s.y -= s.vy;
        s.x += s.vx + Math.sin(t * 0.0014 + s.phase) * 0.22;
        if (s.y < height * 0.12) {
          s.y = height * (0.72 + Math.random() * 0.28);
          s.x = width * (0.28 + Math.random() * 0.44);
        }
        const glow = s.alpha * (0.65 + 0.35 * Math.sin(t * 0.004 + s.phase));
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.8);
        grad.addColorStop(0, `rgba(255, 214, 130, ${glow})`);
        grad.addColorStop(0.45, `rgba(210, 128, 38, ${glow * 0.55})`);
        grad.addColorStop(1, 'rgba(194, 138, 54, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [paused]);

  const handleTogglePause = () => {
    setPaused((prev) => {
      const next = !prev;
      if (next) setStage('reveal');
      return next;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="stroke-full"
      style={{
        position: 'relative',
        height: 'calc(100vh - var(--nav-height))',
        minHeight: '560px',
        maxHeight: '920px',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      <div className="inner-frame" style={{ height: '100%', overflow: 'hidden', position: 'relative' }}>
        {/* Parallax Grill Backdrop */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            y: bgParallaxY,
            scale: bgParallaxScale,
            willChange: 'transform',
          }}
        >
          <motion.img
            src="/images/hero-grill.jpg"
            alt="Dera Khyber Columbus overhead sizzling charcoal BBQ grill with kebabs and chutneys"
            fetchPriority="high"
            decoding="async"
            className={`hero-bg-motion ${paused ? 'is-paused' : ''}`}
            initial={{ opacity: 0.16, scale: 1.08 }}
            animate={{
              opacity: stage === 'ring' ? 0.28 : 0.88,
              filter: stage === 'ring' ? 'brightness(0.45) contrast(1.22)' : 'brightness(0.84) contrast(1.08)',
            }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </motion.div>

        {/* Scroll-darkening Velvet Vignette */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#000',
            opacity: scrimOpacity,
            pointerEvents: 'none',
          }}
        />

        {/* Intro Thin Gold Ring Drawing Over Center Grill */}
        <AnimatePresence>
          {stage === 'ring' && (
            <motion.svg
              key="intro-ring"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.14 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              viewBox="0 0 240 240"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'clamp(190px, 24vw, 310px)',
                height: 'clamp(190px, 24vw, 310px)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            >
              <motion.circle
                cx="120"
                cy="120"
                r="104"
                fill="none"
                stroke="var(--gold-light)"
                strokeWidth="1.25"
                strokeDasharray="660"
                initial={{ strokeDashoffset: 660 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Warm Ember Glow & Subtle Smoke Wisps */}
        <div
          className="hero-ember-glow"
          style={{
            position: 'absolute',
            inset: 0,
            animationPlayState: paused ? 'paused' : 'running',
            pointerEvents: 'none',
          }}
        />

        {/* Floating GPU-light Golden Ember Sparks Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 3,
            mixBlendMode: 'screen',
          }}
        />

        {!paused && (
          <>
            <div className="smoke-wisp" style={{ width: '180px', height: '180px', left: '44%', top: '48%', animationDelay: '0s' }} />
            <div className="smoke-wisp" style={{ width: '240px', height: '240px', left: '52%', top: '54%', animationDelay: '2.8s' }} />
            <div className="smoke-wisp" style={{ width: '170px', height: '170px', left: '37%', top: '56%', animationDelay: '5.5s' }} />
          </>
        )}

        {/* Centerpiece Luminous Wordmark Lockup */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '2rem 1.5rem',
            pointerEvents: 'none',
          }}
        >
          <AnimatePresence>
            {stage === 'reveal' && (
              <motion.div
                key="hero-lockup"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(4px)' }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.05rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'clamp(0.6rem, 2vw, 1.7rem)',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="hero-wordmark-text">DERA</span>
                  <KhyberEmblem size={96} color="var(--gold)" filled animated className="hero-center-emblem" />
                  <span className="hero-wordmark-text">KHYBER</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginTop: '0.15rem',
                    paddingTop: '0.65rem',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold-light)', boxShadow: '0 0 10px var(--gold)' }} />
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(0.84rem, 1.3vw, 1.18rem)',
                      letterSpacing: '0.26em',
                      textTransform: 'uppercase',
                      color: '#efe8db',
                      textShadow: '0 2px 18px rgba(0,0,0,0.92)',
                    }}
                  >
                    A taste of tradition, made royal · Columbus, OH
                  </span>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold-light)', boxShadow: '0 0 10px var(--gold)' }} />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '0.65rem',
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.05rem, 1.5vw, 1.35rem)',
                    letterSpacing: '0.06em',
                    color: 'var(--gold-bright)',
                    textShadow: '0 2px 14px rgba(0,0,0,0.9)',
                    marginTop: '-0.25rem',
                    pointerEvents: 'auto',
                  }}
                >
                  <span dir="rtl" lang="ur">درہ خیبر ریسٹورنٹ</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href="tel:+16142752022"
                    dir="ltr"
                    style={{ unicodeBidi: 'isolate', color: 'var(--gold-bright)', textDecoration: 'none' }}
                  >
                    (614) 275-2022
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Subtle bottom-left location chip once grill takes center stage */}
        <AnimatePresence>
          {stage === 'grill' && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.92, y: 0 }}
              exit={{ opacity: 0 }}
              whileHover={{ opacity: 1, y: -2 }}
              transition={{ duration: 0.65 }}
              onClick={() => setStage('reveal')}
              style={{
                position: 'absolute',
                left: '1.8rem',
                bottom: '1.8rem',
                zIndex: 6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.5rem 1rem',
                background: 'rgba(0,0,0,0.68)',
                border: '1px solid rgba(182,127,48,0.68)',
                backdropFilter: 'blur(6px)',
                color: '#efe8db',
                fontSize: '0.76rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
              }}
              className="hero-replay-badge"
            >
              <KhyberEmblem size={20} color="var(--gold)" bgColor="#000" />
              <span>Dera Khyber · Columbus, OH</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Bottom-Right Filled Gold Pause/Play Control */}
        <button
          type="button"
          onClick={handleTogglePause}
          aria-label={paused ? 'Play grill ambiance animation' : 'Pause grill ambiance animation'}
          className="hero-pause-btn"
          style={{
            position: 'absolute',
            right: '1.8rem',
            bottom: '1.8rem',
            zIndex: 6,
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '1px solid var(--gold-light)',
            background: 'var(--gold)',
            boxShadow: '0 0 24px rgba(182, 127, 48, 0.58)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            transition: 'transform 0.25s ease, background 0.25s ease',
          }}
        >
          {paused ? <Play size={16} fill="#fff" /> : <Pause size={16} fill="#fff" />}
        </button>
      </div>

      <style>{`
        .hero-wordmark-text {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: clamp(3rem, 7.6vw, 6.9rem);
          line-height: 0.92;
          letter-spacing: 0.12em;
          color: #efe8db;
          -webkit-text-stroke: 1.5px var(--gold);
          filter: drop-shadow(0 0 22px rgba(182, 127, 48, 0.48)) drop-shadow(0 12px 32px rgba(0, 0, 0, 0.85));
        }
        @media (max-width: 767px) {
          .hero-center-emblem {
            width: 56px !important;
            height: 56px !important;
          }
          .hero-pause-btn {
            bottom: 4.5rem !important;
            right: 1rem !important;
          }
          .hero-replay-badge {
            bottom: 4.5rem !important;
            left: 1rem !important;
            font-size: 0.66rem !important;
          }
        }
      `}</style>
    </section>
  );
};
