import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, Crosshair, Map as MapIcon, Satellite } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

// Verified GPS coordinates for 425 Industrial Mile Rd, Columbus, OH 43228
const DERA_COORDS: [number, number] = [39.94456, -83.11316];

interface LocationMapProps {
  locationName: string;
  streetLabelA?: string;
  streetLabelB?: string;
  landmark?: string;
  accentColor: string;
  pinX?: number;
  pinY?: number;
  zoom?: number;
}

/**
 * Real, accurate interactive map of 425 Industrial Mile Rd, Columbus, OH 43228.
 * - Gold Map mode: OpenStreetMap street tiles color-graded into obsidian & antique gold (zero API key)
 * - Satellite mode: Esri World Imagery aerial view of the exact plaza & parking lot (zero API key)
 * - Isolated stacking context (z-index: 1) so Leaflet never overlaps the sticky header.
 */
export const LocationMap: React.FC<LocationMapProps> = ({
  locationName,
  accentColor,
  zoom = 16,
}) => {
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const modeMountedRef = useRef(false);
  const [mode, setMode] = useState<'gold' | 'satellite'>('gold');

  useEffect(() => {
    if (!mapElRef.current) return;

    const map = L.map(mapElRef.current, {
      center: DERA_COORDS,
      zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    const initialLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
      maxZoom: 19,
      className: 'dk-gold-map-tiles',
    }).addTo(map);
    tileLayerRef.current = initialLayer;

    // Custom glowing Dera Khyber rosette pin at exact building coordinates
    const rosetteIcon = L.divIcon({
      className: 'dk-map-pin-wrapper',
      html: `
        <div class="dk-map-pin" style="--pin-accent:${accentColor}">
          <span class="dk-map-pin__pulse"></span>
          <div class="dk-map-pin__circle">
            <svg width="30" height="30" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="29" stroke="#d9a857" stroke-width="2" />
              <path d="M32 13 C35 22, 42 29, 51 32 C42 35, 35 42, 32 51 C29 42, 22 35, 13 32 C22 29, 29 22, 32 13 Z" stroke="#ecc474" stroke-width="2.1" stroke-linejoin="round" />
              <path d="M19 19 C27 22.5, 37 22.5, 45 19 C41.5 27, 41.5 37, 45 45 C37 41.5, 27 41.5, 19 45 C22.5 37, 22.5 27, 19 19 Z" stroke="#c28a36" stroke-width="1.6" stroke-linejoin="round" />
              <circle cx="32" cy="32" r="4.5" fill="#ecc474" />
            </svg>
          </div>
          <div class="dk-map-pin__label">Dera Khyber · ${locationName}</div>
        </div>
      `,
      iconSize: [220, 96],
      iconAnchor: [110, 40],
      popupAnchor: [0, -34],
    });

    const marker = L.marker(DERA_COORDS, { icon: rosetteIcon }).addTo(map);
    marker.bindPopup(
      `
      <div style="font-family: 'Marcellus', serif; color: #efe8db; min-width: 220px; padding: 2px 0;">
        <div style="font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: #ecc474; margin-bottom: 4px;">
          Dera Khyber Restaurant
        </div>
        <div style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 15px; line-height: 1.4; margin-bottom: 8px;">
          ${BUSINESS_INFO.fullAddress}<br/>
          <span style="color:#d9a857;">${BUSINESS_INFO.phone}</span> · Daily 11 AM – 9:30 PM
        </div>
        <a href="${BUSINESS_INFO.mapsUrl}" target="_blank" rel="noopener noreferrer"
           style="display:inline-block; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:#000; background:#d9a857; padding:5px 10px; text-decoration:none;">
          Get Directions ↗
        </a>
      </div>
      `,
      { className: 'dk-map-popup' }
    );

    // Subtle radius ring showing immediate neighborhood block
    L.circle(DERA_COORDS, {
      radius: 160,
      color: '#d9a857',
      weight: 1.2,
      opacity: 0.55,
      dashArray: '5 6',
      fillColor: accentColor,
      fillOpacity: 0.12,
    }).addTo(map);

    mapRef.current = map;

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
    };
  }, [locationName, accentColor, zoom]);

  // Swap tile layer cleanly when switching between Gold Street Map & Satellite
  useEffect(() => {
    if (!modeMountedRef.current) {
      modeMountedRef.current = true;
      return;
    }
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const nextLayer =
      mode === 'gold'
        ? L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
            maxZoom: 19,
            className: 'dk-gold-map-tiles',
          })
        : L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            {
              attribution: '&copy; Esri World Imagery',
              maxZoom: 19,
              className: 'dk-sat-map-tiles',
            }
          );

    nextLayer.addTo(map);
    nextLayer.bringToBack();
    tileLayerRef.current = nextLayer;
  }, [mode]);

  const handleRecenter = () => {
    mapRef.current?.flyTo(DERA_COORDS, zoom, { duration: 0.8 });
  };

  return (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        zIndex: 1,
        width: '100%',
        height: '100%',
        minHeight: '460px',
        background: '#050504',
        overflow: 'hidden',
      }}
      className="dk-map-shell"
    >
      <div
        ref={mapElRef}
        style={{ width: '100%', height: '100%', minHeight: '460px', background: '#050504' }}
        aria-label="Interactive street map of Dera Khyber at 425 Industrial Mile Rd, Columbus, OH 43228"
      />

      {/* Top-Left Mode Switcher: Gold Map | Satellite */}
      <div
        style={{
          position: 'absolute',
          top: '14px',
          left: '14px',
          zIndex: 600,
          display: 'inline-flex',
          border: '1px solid #c28a36',
          background: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <button
          type="button"
          onClick={() => setMode('gold')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.85rem',
            fontSize: '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            background: mode === 'gold' ? '#c28a36' : 'transparent',
            color: mode === 'gold' ? '#000' : '#efe8db',
            transition: 'all 0.2s ease',
          }}
        >
          <MapIcon size={12} /> Gold Map
        </button>
        <button
          type="button"
          onClick={() => setMode('satellite')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.85rem',
            fontSize: '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            background: mode === 'satellite' ? '#c28a36' : 'transparent',
            color: mode === 'satellite' ? '#000' : '#efe8db',
            borderLeft: '1px solid rgba(182,127,48,0.45)',
            transition: 'all 0.2s ease',
          }}
        >
          <Satellite size={12} /> Satellite
        </button>
      </div>

      {/* Top-Right Custom Zoom & Recenter Controls */}
      <div
        style={{
          position: 'absolute',
          top: '14px',
          right: '14px',
          zIndex: 600,
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid #c28a36',
          background: 'rgba(0,0,0,0.9)',
        }}
      >
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Zoom in"
          style={{ width: '34px', height: '32px', color: '#ecc474', fontSize: '1.1rem', borderBottom: '1px solid rgba(182,127,48,0.4)' }}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Zoom out"
          style={{ width: '34px', height: '32px', color: '#ecc474', fontSize: '1.1rem', borderBottom: '1px solid rgba(182,127,48,0.4)' }}
        >
          −
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          aria-label="Re-center on Dera Khyber"
          style={{ width: '34px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ecc474' }}
        >
          <Crosshair size={14} />
        </button>
      </div>

      {/* Bottom-Left Address & Directions Floating Card */}
      <div
        style={{
          position: 'absolute',
          left: '14px',
          bottom: '22px',
          zIndex: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.55rem 0.9rem',
          background: 'rgba(0,0,0,0.92)',
          border: '1px solid #c28a36',
          backdropFilter: 'blur(6px)',
          maxWidth: 'calc(100% - 28px)',
        }}
      >
        <div style={{ fontSize: '0.72rem', lineHeight: 1.35, color: '#efe8db' }}>
          <div style={{ letterSpacing: '0.1em', textTransform: 'uppercase', color: '#ecc474' }}>
            425 Industrial Mile Rd
          </div>
          <div style={{ color: 'rgba(239,232,219,0.75)' }}>
            Columbus, OH 43228 · 39.9446°N, 83.1132°W
          </div>
        </div>
        <a
          href={BUSINESS_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.4rem 0.7rem',
            background: '#c28a36',
            color: '#000',
            fontSize: '0.68rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            fontWeight: 600,
          }}
        >
          Directions <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
};
