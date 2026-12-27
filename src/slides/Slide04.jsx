import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const SYMBOLS = [
  {
    id: 'analysis',
    label: 'DATA ANALYSIS',
    color: '#7c3aed',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M4 18V12M10 18V6M16 18V9M22 18V4" />
      </svg>
    ),
  },
  {
    id: 'mood',
    label: 'MOOD CLASSIFICATION',
    color: '#ec4899',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M3 12h3l3-7 4 14 3-7h5" />
      </svg>
    ),
  },
  {
    id: 'recommend',
    label: 'SONG RECOMMENDATIONS',
    color: '#ff8a3d',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

export default function Slide04() {
  const [active, setActive] = useState(null);

  return (
    <SlideLayout slideNumber={4} theme="light">
      <style>{`
        @keyframes s4Wave {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1.1); }
        }
        @keyframes s4Float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <div style={{ maxWidth: 940, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
        {/* Moving Sound Wave Bars */}
        <div
          aria-hidden="true"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            height: 36,
            marginBottom: 18,
          }}
        >
          {[14, 24, 34, 20, 36, 26, 16, 30, 20, 12].map((h, i) => (
            <span
              key={i}
              style={{
                width: 4,
                height: h,
                borderRadius: 999,
                background: 'linear-gradient(180deg, #7c3aed 0%, #ec4899 55%, #ff8a3d 100%)',
                animation: `s4Wave 1.25s ease-in-out ${i * 0.1}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Title */}
        <motion.h2
          className="slide-title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.3rem)', marginBottom: 32, color: '#1b0d33' }}
        >
          Project <span className="grad-text-dark">Abstract</span>
        </motion.h2>

        {/* Two Exact Short Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.5 }}
          style={{
            padding: '40px 44px',
            borderRadius: 30,
            background: '#ffffff',
            border: '1.5px solid rgba(124, 58, 237, 0.16)',
            boxShadow: '0 24px 60px -24px rgba(76, 29, 149, 0.24)',
            marginBottom: 32,
          }}
        >
          <p
            style={{
              margin: '0 0 26px',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
              lineHeight: 1.65,
              fontWeight: 600,
              color: '#1b0d33',
            }}
          >
            SWARALAYA is a data science project that explores music trends and moods across Tamil, Hindi, Telugu and
            Malayalam songs.
          </p>

          <p
            style={{
              margin: 0,
              fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)',
              lineHeight: 1.65,
              fontWeight: 600,
              color: '#2d1c4d',
            }}
          >
            It uses{' '}
            <span
              onMouseEnter={() => setActive('analysis')}
              onMouseLeave={() => setActive(null)}
              style={{
                padding: '2px 10px',
                borderRadius: 10,
                background: active === 'analysis' ? '#7c3aed' : 'rgba(124, 58, 237, 0.12)',
                color: active === 'analysis' ? '#ffffff' : '#6d28d9',
                fontWeight: 800,
                transition: 'all 0.22s ease',
              }}
            >
              data analysis
            </span>
            ,{' '}
            <span
              onMouseEnter={() => setActive('mood')}
              onMouseLeave={() => setActive(null)}
              style={{
                padding: '2px 10px',
                borderRadius: 10,
                background: active === 'mood' ? '#ec4899' : 'rgba(236, 72, 153, 0.12)',
                color: active === 'mood' ? '#ffffff' : '#be185d',
                fontWeight: 800,
                transition: 'all 0.22s ease',
              }}
            >
              mood classification
            </span>{' '}
            and audio features to understand music and{' '}
            <span
              onMouseEnter={() => setActive('recommend')}
              onMouseLeave={() => setActive(null)}
              style={{
                padding: '2px 10px',
                borderRadius: 10,
                background: active === 'recommend' ? '#ff8a3d' : 'rgba(255, 138, 61, 0.16)',
                color: active === 'recommend' ? '#ffffff' : '#c2410c',
                fontWeight: 800,
                transition: 'all 0.22s ease',
              }}
            >
              recommend similar songs
            </span>
            .
          </p>
        </motion.div>

        {/* Interactive Audio Feature Symbols */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 18,
          }}
        >
          {SYMBOLS.map((sym, idx) => {
            const isActive = active === sym.id;
            return (
              <motion.button
                key={sym.id}
                type="button"
                onMouseEnter={() => setActive(sym.id)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive(isActive ? null : sym.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + idx * 0.1 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 20px',
                  borderRadius: 999,
                  border: `2px solid ${isActive ? sym.color : 'rgba(124, 58, 237, 0.16)'}`,
                  background: isActive ? sym.color : '#ffffff',
                  color: isActive ? '#ffffff' : sym.color,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  boxShadow: isActive ? `0 14px 28px -10px ${sym.color}` : '0 8px 20px -12px rgba(45,16,85,0.2)',
                  transform: isActive ? 'translateY(-4px) scale(1.03)' : 'translateY(0)',
                  transition: 'all 0.24s ease',
                }}
              >
                {sym.icon}
                <span>{sym.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
