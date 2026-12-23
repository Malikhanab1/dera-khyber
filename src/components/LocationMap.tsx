import React from 'react';
import { KhyberEmblem } from './Ornaments';

interface LocationMapProps {
  locationName: string;
  streetLabelA: string;
  streetLabelB: string;
  landmark: string;
  accentColor: string;
  pinX?: number;
  pinY?: number;
}

/**
 * Custom architectural black-and-gold vector street map
 * replicating the iconic COTE "Visit Us" left-panel map aesthetic.
 */
export const LocationMap: React.FC<LocationMapProps> = ({
  locationName,
  streetLabelA,
  streetLabelB,
  landmark,
  accentColor,
  pinX = 52,
  pinY = 50,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '460px',
        background: '#050504',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gold radial aura behind location pin */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${pinX}% ${pinY}%, ${accentColor}44 0%, rgba(182,127,48,0.12) 24%, rgba(0,0,0,0) 60%)`,
          pointerEvents: 'none',
        }}
      />

      <svg
        viewBox="0 0 800 760"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-label={`Stylized street map of ${locationName}`}
      >
        {/* Outer architectural city grid */}
        <g stroke="#b67f30" strokeOpacity="0.22" strokeWidth="1.2">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 70 + 20} x2="800" y2={i * 70 + 20} />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 72 + 10} y1="0" x2={i * 72 + 10} y2="760" />
          ))}
        </g>

        {/* City Blocks (matte dark charcoal with faint brass edges) */}
        <g fill="#0c0b09" stroke="#b67f30" strokeOpacity="0.18" strokeWidth="1">
          <rect x="92" y="102" width="118" height="48" />
          <rect x="234" y="102" width="122" height="48" />
          <rect x="380" y="102" width="124" height="48" />
          <rect x="528" y="102" width="120" height="48" />
          <rect x="92" y="172" width="118" height="52" />
          <rect x="234" y="172" width="122" height="52" />
          <rect x="380" y="172" width="124" height="52" />
          <rect x="528" y="172" width="120" height="52" />
          <rect x="92" y="246" width="118" height="50" />
          <rect x="234" y="246" width="122" height="50" />
          <rect x="380" y="246" width="124" height="50" fill="#13100b" strokeOpacity="0.4" />
          <rect x="528" y="246" width="120" height="50" />
          <rect x="92" y="318" width="118" height="56" />
          <rect x="234" y="318" width="122" height="56" />
          <rect x="528" y="318" width="120" height="56" />
          <rect x="92" y="396" width="118" height="54" />
          <rect x="234" y="396" width="122" height="54" />
          <rect x="380" y="396" width="124" height="54" />
          <rect x="528" y="396" width="120" height="54" />
          <rect x="92" y="472" width="118" height="52" />
          <rect x="234" y="472" width="122" height="52" />
          <rect x="380" y="472" width="124" height="52" />
          <rect x="528" y="472" width="120" height="52" />
          <rect x="92" y="546" width="118" height="54" />
          <rect x="234" y="546" width="122" height="54" />
          <rect x="380" y="546" width="124" height="54" />
          <rect x="528" y="546" width="120" height="54" />
        </g>

        {/* Major Avenues (prominent gold strokes) */}
        <g stroke="#b67f30" strokeOpacity="0.62" strokeWidth="2.4">
          <line x1="0" y1="304" x2="800" y2="304" />
          <line x1="0" y1="386" x2="800" y2="386" />
          <line x1="368" y1="0" x2="368" y2="760" />
          <line x1="516" y1="0" x2="516" y2="760" />
        </g>

        {/* Diagonal grand boulevard */}
        <line
          x1="40"
          y1="740"
          x2="760"
          y2="40"
          stroke="#b67f30"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Street Typography */}
        <text
          x="130"
          y="296"
          fill="#d29d4b"
          fontSize="13"
          letterSpacing="3"
          fontFamily="Marcellus, serif"
          opacity="0.85"
        >
          {streetLabelA.toUpperCase()}
        </text>
        <text
          x="358"
          y="590"
          fill="#d29d4b"
          fontSize="13"
          letterSpacing="3"
          fontFamily="Marcellus, serif"
          opacity="0.85"
          transform="rotate(-90 358 590)"
        >
          {streetLabelB.toUpperCase()}
        </text>
        <text
          x="540"
          y="276"
          fill="#efe8db"
          fontSize="11"
          letterSpacing="2"
          fontFamily="Marcellus, serif"
          opacity="0.55"
        >
          {landmark.toUpperCase()}
        </text>

        {/* Concentric target rings around restaurant */}
        <circle
          cx={(pinX / 100) * 800}
          cy={(pinY / 100) * 760}
          r="58"
          fill="none"
          stroke="#b67f30"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx={(pinX / 100) * 800}
          cy={(pinY / 100) * 760}
          r="98"
          fill="none"
          stroke="#b67f30"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </svg>

      {/* Glowing Flower Pin */}
      <div
        style={{
          position: 'absolute',
          left: `${pinX}%`,
          top: `${pinY}%`,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.45rem',
        }}
      >
        <div
          style={{
            padding: '5px',
            borderRadius: '50%',
            boxShadow: `0 0 28px ${accentColor}aa, 0 0 12px rgba(182,127,48,0.85)`,
            background: '#000',
          }}
        >
          <KhyberEmblem size={46} color="#e0b363" bgColor="#000" />
        </div>
        <div
          style={{
            background: 'rgba(0,0,0,0.92)',
            border: `1px solid ${accentColor}`,
            padding: '0.28rem 0.7rem',
            fontSize: '0.72rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#efe8db',
            whiteSpace: 'nowrap',
          }}
        >
          Dera Khyber · {locationName}
        </div>
      </div>

      {/* Subtle compass rose bottom-right */}
      <div
        style={{
          position: 'absolute',
          bottom: '1.2rem',
          right: '1.35rem',
          color: '#b67f30',
          opacity: 0.55,
          fontSize: '0.68rem',
          letterSpacing: '0.2em',
          fontFamily: 'Marcellus, serif',
        }}
      >
        N · 39°57&apos; · W 83°07&apos;
      </div>
    </div>
  );
};
