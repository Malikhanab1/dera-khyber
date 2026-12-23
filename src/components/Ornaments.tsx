import React from 'react';
import { motion } from 'framer-motion';

interface EmblemProps {
  size?: number;
  color?: string;
  bgColor?: string;
  filled?: boolean;
  className?: string;
  animated?: boolean;
}

/**
 * Signature Dera Khyber circular rosette crest.
 * Mirrors the circular gold flower emblem on COTE, redesigned as a
 * Mughal-Khyber 8-petal lotus star inside a double-ring seal.
 */
export const KhyberEmblem: React.FC<EmblemProps> = ({
  size = 56,
  color = '#b67f30',
  bgColor = '#000000',
  filled = false,
  className = '',
  animated = false,
}) => {
  const strokeColor = filled ? '#000000' : color;
  const circleFill = filled ? '#efe8db' : bgColor;

  if (animated) {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        initial={{ opacity: 0, rotate: -18, scale: 0.9 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.circle
          cx="32"
          cy="32"
          r="30"
          fill={circleFill}
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="190"
          initial={{ strokeDashoffset: 190 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="32"
          cy="32"
          r="25"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.85"
          strokeDasharray="160"
          initial={{ strokeDashoffset: 160 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M32 13 C35 22, 42 29, 51 32 C42 35, 35 42, 32 51 C29 42, 22 35, 13 32 C22 29, 29 22, 32 13 Z"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinejoin="round"
          strokeDasharray="140"
          initial={{ strokeDashoffset: 140, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.25 }}
        />
        <motion.path
          d="M19 19 C27 22.5, 37 22.5, 45 19 C41.5 27, 41.5 37, 45 45 C37 41.5, 27 41.5, 19 45 C22.5 37, 22.5 27, 19 19 Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinejoin="round"
          strokeDasharray="140"
          initial={{ strokeDashoffset: 140, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.9 }}
          transition={{ duration: 1.05, delay: 0.38 }}
        />
        <motion.circle
          cx="32"
          cy="32"
          r="4.2"
          fill={strokeColor}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.45, delay: 0.85 }}
        />
      </motion.svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="32" cy="32" r="30" fill={filled ? circleFill : '#2a080d'} stroke={color} strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.88" />
      {/* Subtle royal fort arch crown echoing Dera Khyber crest logo */}
      <path d="M22 24 L24 19 L28 21 L32 16 L36 21 L40 19 L42 24" stroke={strokeColor} strokeWidth="1.15" strokeLinejoin="round" opacity="0.9" />
      <path
        d="M32 13 C35 22, 42 29, 51 32 C42 35, 35 42, 32 51 C29 42, 22 35, 13 32 C22 29, 29 22, 32 13 Z"
        stroke={strokeColor}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M19 19 C27 22.5, 37 22.5, 45 19 C41.5 27, 41.5 37, 45 45 C37 41.5, 27 41.5, 19 45 C22.5 37, 22.5 27, 19 19 Z"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <circle cx="32" cy="32" r="4.2" fill={strokeColor} />
    </svg>
  );
};

/** Geometric corner fretwork lattice seen at top-left, top-right, and cards */
export const CornerFretwork: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
  color?: string;
  className?: string;
}> = ({ position, size = 34, color = '#b67f30', className = '' }) => {
  const transforms: Record<string, string> = {
    tl: 'none',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      style={{ transform: transforms[position], pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <path d="M0 1H35M1 0V35" stroke={color} strokeWidth="1.1" />
      <path d="M1 11H21V21H11V1" stroke={color} strokeWidth="1" />
      <path d="M1 21H7V7H21V1" stroke={color} strokeWidth="1" />
      <path d="M11 21V29H1" stroke={color} strokeWidth="1" />
      <path d="M21 11H29V1" stroke={color} strokeWidth="1" />
    </svg>
  );
};

/** Subtle smaller square fretwork corner used on location cards and mantra box */
export const MiniCornerFret: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}> = ({ position, color = '#b67f30' }) => {
  const styles: Record<string, React.CSSProperties> = {
    tl: { top: 5, left: 5, transform: 'none' },
    tr: { top: 5, right: 5, transform: 'scaleX(-1)' },
    bl: { bottom: 5, left: 5, transform: 'scaleY(-1)' },
    br: { bottom: 5, right: 5, transform: 'scale(-1, -1)' },
  };
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      style={{ position: 'absolute', pointerEvents: 'none', ...styles[position] }}
      aria-hidden="true"
    >
      <path d="M1 17V1H17" stroke={color} strokeWidth="1" />
      <path d="M5 12V5H12" stroke={color} strokeWidth="0.9" opacity="0.85" />
      <circle cx="5" cy="5" r="1.2" fill={color} />
    </svg>
  );
};

/** Dotted divider with centered rosette emblem */
export const DottedEmblemDivider: React.FC<{
  color?: string;
  emblemSize?: number;
  className?: string;
}> = ({ color = '#b67f30', emblemSize = 36, className = '' }) => (
  <div
    className={className}
    style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', width: '100%' }}
  >
    <div style={{ flex: 1, borderTop: `1.5px dotted ${color}`, opacity: 0.85 }} />
    <KhyberEmblem size={emblemSize} color={color} bgColor="transparent" />
    <div style={{ flex: 1, borderTop: `1.5px dotted ${color}`, opacity: 0.85 }} />
  </div>
);

/** Vintage editorial SVG wordmarks for Press cards */
export const PublicationLogo: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'YouTube Shorts':
      return (
        <span style={{ fontFamily: 'Tenor Sans, sans-serif', fontSize: '1.18rem', letterSpacing: '0.1em', fontWeight: 700, color: '#6e1420' }}>
          ▶ YOUTUBE SHORTS
        </span>
      );
    case 'Instagram Reels':
      return (
        <span style={{ fontFamily: 'Marcellus, serif', fontSize: '1.22rem', letterSpacing: '0.06em', fontWeight: 600, color: '#6e1420' }}>
          INSTAGRAM REELS
        </span>
      );
    case 'TikTok':
      return (
        <span style={{ fontFamily: 'Tenor Sans, sans-serif', fontSize: '1.35rem', letterSpacing: '0.14em', fontWeight: 700, color: '#000' }}>
          ♪ TikTok
        </span>
      );
    case 'Facebook Reels':
      return (
        <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.26rem', fontWeight: 700, color: '#2b0d12' }}>
          Facebook Reels
        </span>
      );
    case 'Daily Jazba News':
      return (
        <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.22rem', fontWeight: 700, color: '#6e1420', letterSpacing: '0.02em' }}>
          Daily Jazba News
        </span>
      );
    case 'DoorDash':
      return (
        <span style={{ fontFamily: 'Tenor Sans, sans-serif', fontSize: '1.24rem', letterSpacing: '0.16em', fontWeight: 700, color: '#8f1a24' }}>
          DOORDASH
        </span>
      );
    case 'Uber Eats':
      return (
        <span style={{ fontFamily: 'Tenor Sans, sans-serif', fontSize: '1.24rem', letterSpacing: '0.12em', fontWeight: 700, color: '#1e4d2e' }}>
          UBER EATS
        </span>
      );
    case 'Robb Report':
      return (
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 700,
            fontSize: '1.45rem',
            letterSpacing: '-0.02em',
            color: '#000',
          }}
        >
          RobbReport
        </span>
      );
    case 'Forbes':
      return (
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 700,
            fontSize: '1.75rem',
            letterSpacing: '-0.03em',
            color: '#000',
          }}
        >
          Forbes
        </span>
      );
    case 'Condé Nast Traveler':
      return (
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: '0.88rem',
              fontStyle: 'italic',
              letterSpacing: '0.04em',
              color: '#000',
            }}
          >
            Condé Nast
          </span>
          <span
            style={{
              fontFamily: 'Marcellus, serif',
              fontSize: '1.3rem',
              letterSpacing: '0.06em',
              color: '#000',
            }}
          >
            Traveler
          </span>
        </span>
      );
    case 'FOOD & WINE':
      return (
        <span
          style={{
            fontFamily: 'Marcellus, serif',
            fontSize: '1.22rem',
            letterSpacing: '0.12em',
            color: '#000',
            fontWeight: 600,
          }}
        >
          FOOD &amp; WINE
        </span>
      );
    case 'Wine Spectator':
      return (
        <span
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: '1.5rem',
            fontWeight: 700,
            fontStyle: 'italic',
            color: '#000',
          }}
        >
          Wine Spectator
        </span>
      );
    case 'RESY':
      return (
        <span
          style={{
            fontFamily: 'Tenor Sans, sans-serif',
            fontSize: '1.45rem',
            letterSpacing: '0.18em',
            fontWeight: 600,
            color: '#000',
          }}
        >
          RESY
        </span>
      );
    case 'Grub Street':
      return (
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: '1.38rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            color: '#000',
          }}
        >
          GRUB STREET
        </span>
      );
    default:
      return (
        <span style={{ fontFamily: 'Marcellus, serif', fontSize: '1.2rem', color: '#000' }}>
          {name}
        </span>
      );
  }
};

/** Engraved botanical/culinary illustrations used inside the cream menu parchment */
export const MenuEngraving: React.FC<{
  type: 'grill' | 'chop' | 'handi' | 'caviar' | 'goblet';
  color?: string;
}> = ({ type, color = '#1e4d2e' }) => {
  return (
    <svg width="76" height="54" viewBox="0 0 80 56" fill="none" stroke={color} strokeWidth="1.2">
      {type === 'grill' && (
        <>
          <ellipse cx="40" cy="30" rx="30" ry="12" />
          <ellipse cx="40" cy="30" rx="22" ry="8" strokeDasharray="3 2" />
          <path d="M22 28H58M26 24H54M26 32H54" strokeWidth="0.9" />
          <path d="M30 22 C31 15, 29 12, 32 7" stroke="#b67f30" strokeWidth="1.1" />
          <path d="M40 20 C42 13, 39 9, 41 4" stroke="#b67f30" strokeWidth="1.1" />
          <path d="M50 22 C49 15, 51 12, 48 7" stroke="#b67f30" strokeWidth="1.1" />
        </>
      )}
      {type === 'chop' && (
        <>
          <path d="M14 34 C14 20, 28 14, 42 18 C52 21, 56 30, 50 38 C44 45, 20 44, 14 34 Z" />
          <path d="M50 29 L68 18 L71 22 L53 33" />
          <circle cx="29" cy="28" r="4" strokeDasharray="2 2" />
          <path d="M22 35 C28 38, 38 38, 43 32" stroke="#b67f30" strokeWidth="0.9" />
        </>
      )}
      {type === 'handi' && (
        <>
          <path d="M20 26 C18 40, 26 46, 40 46 C54 46, 62 40, 60 26 Z" />
          <ellipse cx="40" cy="26" rx="20" ry="5" />
          <ellipse cx="40" cy="22" rx="14" ry="3.5" stroke="#b67f30" />
          <circle cx="40" cy="15" r="3" />
          <path d="M18 30 C13 30, 13 36, 19 36M62 30 C67 30, 67 36, 61 36" />
        </>
      )}
      {type === 'caviar' && (
        <>
          <ellipse cx="40" cy="36" rx="26" ry="10" />
          <path d="M14 36V42 C14 48, 66 48, 66 42V36" />
          <rect x="25" y="18" width="30" height="14" rx="2" fill="#efe8db" />
          <ellipse cx="40" cy="18" rx="15" ry="4.5" stroke="#b67f30" />
          <circle cx="34" cy="18" r="1.4" fill={color} />
          <circle cx="40" cy="17.5" r="1.4" fill={color} />
          <circle cx="46" cy="18" r="1.4" fill={color} />
        </>
      )}
      {type === 'goblet' && (
        <>
          <path d="M26 12 H54 L44 30 H36 Z" />
          <line x1="40" y1="30" x2="40" y2="46" />
          <ellipse cx="40" cy="46" rx="12" ry="3" />
          <path d="M30 20 H50" stroke="#b67f30" strokeWidth="1" />
        </>
      )}
    </svg>
  );
};
