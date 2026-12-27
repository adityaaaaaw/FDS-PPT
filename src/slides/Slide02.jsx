import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const SECTIONS = [
  {
    id: 'problem',
    tag: '01 • WHAT IS THE PROBLEM?',
    title: 'Fragmented Discovery',
    sentence: 'Finding songs across different Indian languages and discovering music by mood is challenging.',
    accent: '#e11d48',
    glow: 'rgba(225, 29, 72, 0.28)',
    iconBg: '#ffe4e8',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    id: 'importance',
    tag: '02 • WHY IS IT IMPORTANT?',
    title: 'Hidden Audio Patterns',
    sentence: 'Analysing audio features like energy, valence and tempo helps us understand music trends.',
    accent: '#d9531e',
    glow: 'rgba(217, 83, 30, 0.28)',
    iconBg: '#ffedd5',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18" />
        <path d="M8 8v8" />
        <path d="M16 6v12" />
        <path d="M4 11v2" />
        <path d="M20 9v6" />
      </svg>
    ),
  },
  {
    id: 'solution',
    tag: '03 • WHAT SWARALAYA SOLVES',
    title: 'Data-Driven Discovery',
    sentence: 'SWARALAYA analyses multilingual music, classifies moods and recommends similar songs.',
    accent: '#6d28d9',
    glow: 'rgba(109, 40, 217, 0.3)',
    iconBg: '#ede9fe',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
];

const FLOW_STEPS = [
  'Raw Music Catalog',
  'Audio Feature Analysis',
  'Mood Understanding',
  'Smart Recommendations',
];

const NOTES = [
  { char: '♪', left: '6%', top: '18%', size: '24px', delay: 0 },
  { char: '♫', left: '92%', top: '16%', size: '26px', delay: 0.8 },
  { char: '♩', left: '88%', top: '70%', size: '22px', delay: 1.4 },
  { char: '♪', left: '4%', top: '72%', size: '20px', delay: 2.0 },
];

export default function Slide02() {
  const [activeId, setActiveId] = useState('solution');

  return (
    <SlideLayout slideNumber={2}>
      <style>{`
        @keyframes s2Spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes s2Float {
          0%, 100% { transform: translateY(0px) rotate(-6deg); opacity: 0.22; }
          50% { transform: translateY(-14px) rotate(6deg); opacity: 0.48; }
        }
        @keyframes s2Wave {
          0%, 100% { transform: scaleY(0.45); }
          50% { transform: scaleY(1.15); }
        }
      `}</style>

      <div style={{ position: 'relative', padding: '10px 0' }}>
        {/* Subtle Rotating Vinyl Background Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 260"
          style={{
            position: 'absolute',
            right: '-60px',
            top: '-54px',
            width: '260px',
            height: '260px',
            opacity: 0.16,
            pointerEvents: 'none',
            animation: 's2Spin 26s linear infinite',
          }}
        >
          <circle cx="130" cy="130" r="122" fill="#18062f" stroke="#c084fc" strokeWidth="2" />
          <circle cx="130" cy="130" r="98" fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="8 6" />
          <circle cx="130" cy="130" r="72" fill="none" stroke="rgba(255,138,61,0.45)" />
          <circle cx="130" cy="130" r="38" fill="url(#s2VinylLabel)" />
          <circle cx="130" cy="130" r="10" fill="#140626" />
          <defs>
            <linearGradient id="s2VinylLabel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="55%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#ff8a3d" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Music Notes */}
        {NOTES.map((n, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: n.left,
              top: n.top,
              fontSize: n.size,
              color: idx % 2 === 0 ? '#c084fc' : '#ff8a3d',
              pointerEvents: 'none',
              animation: `s2Float 5.5s ease-in-out ${n.delay}s infinite`,
            }}
          >
            {n.char}
          </span>
        ))}

        {/* Header */}
        <div className="slide-header" style={{ position: 'relative', zIndex: 2, marginBottom: '34px' }}>
          <span className="slide-kicker">
            <span>02 • PROBLEM STATEMENT</span>
            <span
              aria-hidden="true"
              style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 3, height: 14, marginLeft: 4 }}
            >
              {[8, 14, 10, 14, 7].map((h, i) => (
                <span
                  key={i}
                  style={{
                    width: 2.5,
                    height: h,
                    borderRadius: 2,
                    background: 'linear-gradient(180deg, #ff8a3d, #c084fc)',
                    animation: `s2Wave 1.1s ease-in-out ${i * 0.14}s infinite`,
                  }}
                />
              ))}
            </span>
          </span>

          <h2 className="slide-title" style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)', margin: 0 }}>
            Understanding Music <span className="grad-text">Beyond Listening</span>
          </h2>
        </div>

        {/* Three Interactive Sections — Heading + One Short Sentence Only */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '24px',
            marginBottom: '42px',
          }}
        >
          {SECTIONS.map((sec, idx) => {
            const isActive = activeId === sec.id;
            return (
              <motion.button
                key={sec.id}
                type="button"
                onClick={() => setActiveId(sec.id)}
                onMouseEnter={() => setActiveId(sec.id)}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.12, duration: 0.45 }}
                style={{
                  textAlign: 'left',
                  padding: '32px 28px',
                  borderRadius: '26px',
                  border: `2px solid ${isActive ? sec.accent : 'rgba(255,255,255,0.8)'}`,
                  background: '#ffffff',
                  color: '#1b0d33',
                  cursor: 'pointer',
                  transform: isActive ? 'translateY(-6px)' : 'translateY(0)',
                  boxShadow: isActive
                    ? `0 24px 48px -16px ${sec.glow}`
                    : '0 14px 30px -18px rgba(10, 2, 24, 0.45)',
                  transition: 'transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: sec.accent,
                    }}
                  >
                    {sec.tag}
                  </span>
                  <span
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '14px',
                      display: 'grid',
                      placeItems: 'center',
                      background: isActive ? sec.accent : sec.iconBg,
                      color: isActive ? '#ffffff' : sec.accent,
                      transition: 'all 0.25s ease',
                      flexShrink: 0,
                    }}
                  >
                    {sec.icon}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                    fontWeight: 800,
                    margin: 0,
                    lineHeight: 1.15,
                    color: '#1b0d33',
                  }}
                >
                  {sec.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: '1.02rem',
                    lineHeight: 1.55,
                    color: '#433262',
                  }}
                >
                  {sec.sentence}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Animated Left-to-Right Bottom Process Flow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.5 }}
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            padding: '20px 28px',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, rgba(124,58,237,0.22), rgba(236,72,153,0.18), rgba(255,138,61,0.22))',
            border: '1px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(14px)',
          }}
        >
          {FLOW_STEPS.map((step, i) => (
            <React.Fragment key={step}>
              <motion.span
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.58 + i * 0.16, duration: 0.35 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                }}
              >
                {step}
              </motion.span>
              {i < FLOW_STEPS.length - 1 && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.66 + i * 0.16, duration: 0.3 }}
                  style={{
                    color: '#ffb86c',
                    fontWeight: 800,
                    fontSize: '1.15rem',
                  }}
                >
                  →
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
