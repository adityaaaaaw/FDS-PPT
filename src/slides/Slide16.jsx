import React from 'react';
import { motion } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';
import { SWARALAYA_DATA } from '../data/swaralayaData.js';

const FALLBACK_ART = (title, idx) => {
  const colors = [
    ['#7c3aed', '#ff5e6c'],
    ['#ec4899', '#ff8a3d'],
    ['#6d28d9', '#c084fc'],
    ['#ff5e6c', '#ffb86c'],
  ];
  const [c1, c2] = colors[idx % colors.length];
  const ch = (title || '♪').trim().charAt(0).toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='${c1}'/><stop offset='100%' stop-color='${c2}'/>
    </linearGradient></defs>
    <rect width='96' height='96' rx='14' fill='url(#g)'/>
    <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' fill='#fff' font-family='sans-serif' font-size='38' font-weight='800'>${ch}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// 8 radial trajectories emerging strictly from the vinyl center outward (avoiding text bands)
const TRAJECTORIES = [
  { tx: '-310px', ty: '-120px', rot: '-16deg', delay: 0.0, dur: 6.4 },
  { tx: '310px', ty: '-125px', rot: '18deg', delay: 0.8, dur: 6.8 },
  { tx: '-360px', ty: '25px', rot: '-10deg', delay: 1.6, dur: 6.6 },
  { tx: '360px', ty: '20px', rot: '12deg', delay: 2.4, dur: 6.5 },
  { tx: '-270px', ty: '125px', rot: '14deg', delay: 3.2, dur: 6.9 },
  { tx: '270px', ty: '120px', rot: '-15deg', delay: 4.0, dur: 6.4 },
  { tx: '-210px', ty: '-175px', rot: '-22deg', delay: 4.8, dur: 6.7 },
  { tx: '215px', ty: '-175px', rot: '20deg', delay: 5.6, dur: 6.6 },
];

const PARTICLES = [
  { char: '♪', tx: '-190px', ty: '-95px', delay: 0.4, color: '#c084fc' },
  { char: '♫', tx: '200px', ty: '-85px', delay: 1.5, color: '#ff8a3d' },
  { char: '♪', tx: '-225px', ty: '60px', delay: 2.6, color: '#ff5e6c' },
  { char: '♩', tx: '220px', ty: '70px', delay: 3.7, color: '#e9d5ff' },
  { char: '♫', tx: '-155px', ty: '-150px', delay: 4.4, color: '#ffb86c' },
  { char: '♪', tx: '160px', ty: '-145px', delay: 5.1, color: '#ec4899' },
];

export default function Slide16() {
  const tracks = SWARALAYA_DATA.sample_tracks || [];

  return (
    <SlideLayout slideNumber={16}>
      <style>{`
        @keyframes s16Spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes s16PulseRing {
          0% { transform: scale(0.55); opacity: 0.65; }
          100% { transform: scale(1.65); opacity: 0; }
        }
        @keyframes s16Emerge {
          0% {
            transform: translate(-50%, -50%) translate(0px, 0px) scale(0.15) rotate(0deg);
            opacity: 0;
          }
          16% {
            transform: translate(-50%, -50%) translate(calc(var(--tx) * 0.28), calc(var(--ty) * 0.28)) scale(0.68) rotate(calc(var(--rot) * 0.35));
            opacity: 0.98;
          }
          68% {
            transform: translate(-50%, -50%) translate(calc(var(--tx) * 0.85), calc(var(--ty) * 0.85)) scale(1) rotate(calc(var(--rot) * 0.85));
            opacity: 0.95;
          }
          100% {
            transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(0.88) rotate(var(--rot));
            opacity: 0;
          }
        }
        @keyframes s16Particle {
          0% {
            transform: translate(-50%, -50%) translate(0px, 0px) scale(0.4);
            opacity: 0;
          }
          25% { opacity: 0.85; }
          100% {
            transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(1.15);
            opacity: 0;
          }
        }
      `}</style>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          textAlign: 'center',
          position: 'relative',
          minHeight: '560px',
        }}
      >
        {/* Top Heading — Clear & Unobstructed */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <h1
            className="grad-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)',
              fontWeight: 800,
              letterSpacing: '0.06em',
              margin: 0,
              lineHeight: 1.02,
            }}
          >
            THANK YOU
          </h1>
        </motion.div>

        {/* Centerpiece Rotating Vinyl + Emerging Album Covers */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '920px',
            height: '330px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'visible',
          }}
        >
          {/* Glowing Expanding Sound Wave Rings */}
          {[0, 1.4, 2.8].map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                border: '2px solid rgba(192, 132, 252, 0.55)',
                boxShadow: '0 0 28px rgba(255, 94, 108, 0.25)',
                pointerEvents: 'none',
                animation: `s16PulseRing 4.2s ease-out ${delay}s infinite`,
              }}
            />
          ))}

          {/* Floating Music Note Particles Emerging From Vinyl */}
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                fontSize: '22px',
                color: p.color,
                pointerEvents: 'none',
                zIndex: 2,
                ['--tx']: p.tx,
                ['--ty']: p.ty,
                animation: `s16Particle 5.4s ease-out ${p.delay}s infinite`,
              }}
            >
              {p.char}
            </span>
          ))}

          {/* Album Covers Emerging Strictly FROM INSIDE the Center of the Vinyl */}
          {TRAJECTORIES.map((traj, idx) => {
            const track = tracks[idx % Math.max(1, tracks.length)] || {};
            const fallback = FALLBACK_ART(track.track_name, idx);
            return (
              <img
                key={idx}
                src={track.artwork_url || fallback}
                alt={track.track_name || 'Album artwork'}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = fallback;
                }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '68px',
                  height: '68px',
                  borderRadius: '14px',
                  objectFit: 'cover',
                  border: '2px solid rgba(255, 255, 255, 0.55)',
                  boxShadow: '0 14px 30px rgba(8, 2, 22, 0.65), 0 0 18px rgba(255, 138, 61, 0.35)',
                  pointerEvents: 'none',
                  zIndex: 3,
                  opacity: 0,
                  ['--tx']: traj.tx,
                  ['--ty']: traj.ty,
                  ['--rot']: traj.rot,
                  animation: `s16Emerge ${traj.dur}s cubic-bezier(0.22, 0.61, 0.36, 1) ${traj.delay}s infinite`,
                }}
              />
            );
          })}

          {/* Large Continuously Rotating Central Vinyl Disc */}
          <div
            aria-label="Rotating SWARALAYA vinyl record"
            style={{
              position: 'relative',
              zIndex: 4,
              width: '264px',
              height: '264px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle at center, #2d1154 0%, #120524 58%, #220b3f 100%)',
              boxShadow:
                '0 28px 70px rgba(6, 1, 18, 0.8), 0 0 55px rgba(124, 58, 237, 0.45), inset 0 0 0 3px rgba(255,255,255,0.16)',
              display: 'grid',
              placeItems: 'center',
              animation: 's16Spin 14s linear infinite',
            }}
          >
            {/* Grooves */}
            <div
              style={{
                position: 'absolute',
                inset: '14px',
                borderRadius: '50%',
                background:
                  'repeating-radial-gradient(circle at center, rgba(255,255,255,0.065) 0px, rgba(255,255,255,0.065) 1px, transparent 2px, transparent 7px)',
              }}
            />
            {/* Iridescent Sheen */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background:
                  'conic-gradient(from 30deg, transparent 0deg, rgba(192,132,252,0.28) 50deg, transparent 105deg, rgba(255,94,108,0.24) 220deg, transparent 285deg)',
              }}
            />
            {/* Center Label Portal */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 52%, #ff8a3d 100%)',
                boxShadow: '0 0 32px rgba(255, 94, 108, 0.65)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
              }}
            >
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#140626',
                  boxShadow: '0 0 0 3px rgba(255,255,255,0.5)',
                  marginBottom: '2px',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.58rem',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  color: '#fff',
                }}
              >
                SWARALAYA
              </span>
            </div>
          </div>
        </div>

        {/* Supporting Line & Team Credit — Clear & Unobstructed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ position: 'relative', zIndex: 10, maxWidth: '640px' }}
        >
          <p
            style={{
              margin: '0 0 12px',
              fontSize: 'clamp(1.08rem, 2vw, 1.38rem)',
              fontWeight: 600,
              color: '#f5eeff',
              lineHeight: 1.45,
            }}
          >
            Every song tells a story. SWARALAYA helps us explore it.
          </p>

          <p
            style={{
              margin: 0,
              display: 'inline-block',
              padding: '7px 18px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: '#ffd3b6',
            }}
          >
            Learning Group 10
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
