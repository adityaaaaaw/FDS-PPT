import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const STEPS = [
  'Inspect Data',
  'Check Missing Values',
  'Find Duplicates',
  'Review Songs',
  'Check Audio Features',
  'Clean Dataset',
];

const RESULTS = [
  { value: 18952, label: 'Total Records', accent: '#c084fc' },
  { value: 0, label: 'Duplicate Rows', accent: '#34d399' },
  { value: 0, label: 'Duplicate Track IDs', accent: '#34d399' },
  { value: 4409, label: 'Repeated Song-Artist Pairs', accent: '#ff8a3d' },
  { value: 6, label: 'Rows with Missing Audio Fields', accent: '#ff5e6c' },
];

const CODE_TEXT = `swaralaya_clean = swaralaya.drop_duplicates().copy()

essential_columns = [
    'track_id', 'track_name',
    'artist_name', 'language'
]

swaralaya_clean = swaralaya_clean.dropna(
    subset=essential_columns
).copy()`;

function CountUp({ target }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (target === 0) {
      setDisplay(0);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return <>{display.toLocaleString('en-IN')}</>;
}

const FLOATERS = [
  { char: '♪', left: '4%', top: '20%', color: '#c084fc', delay: 0 },
  { char: '{}', left: '93%', top: '18%', color: '#ff8a3d', delay: 0.9 },
  { char: '♫', left: '92%', top: '76%', color: '#ec4899', delay: 1.5 },
  { char: '01', left: '5%', top: '78%', color: '#ff5e6c', delay: 2.1 },
];

export default function Slide05() {
  const [activeStep, setActiveStep] = useState(0);
  const [showCode, setShowCode] = useState(false);

  return (
    <SlideLayout slideNumber={5}>
      <style>{`
        @keyframes s5Float {
          0%, 100% { transform: translateY(0); opacity: 0.18; }
          50% { transform: translateY(-12px); opacity: 0.4; }
        }
      `}</style>

      <div style={{ position: 'relative' }}>
        {/* Floating Data & Music Symbols */}
        {FLOATERS.map((f, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: f.left,
              top: f.top,
              fontFamily: f.char.length > 1 ? 'var(--font-mono)' : 'inherit',
              fontSize: f.char.length > 1 ? '16px' : '22px',
              fontWeight: 700,
              color: f.color,
              pointerEvents: 'none',
              animation: `s5Float 5.5s ease-in-out ${f.delay}s infinite`,
            }}
          >
            {f.char}
          </span>
        ))}

        {/* Header */}
        <div className="slide-header" style={{ marginBottom: 28 }}>
          <span className="slide-kicker">05 • DATA CLEANING</span>
          <h2 className="slide-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', margin: 0 }}>
            Preparing the Data <span className="grad-text">for Analysis</span>
          </h2>
        </div>

        {/* 6 Clickable Visual Process Steps */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            padding: '18px 20px',
            borderRadius: 24,
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            backdropFilter: 'blur(14px)',
            marginBottom: 30,
          }}
        >
          {STEPS.map((label, idx) => {
            const isSelected = activeStep === idx;
            const isPassed = idx < activeStep;
            return (
              <React.Fragment key={label}>
                <motion.button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                  style={{
                    flex: '1 1 120px',
                    padding: '12px 10px',
                    borderRadius: 16,
                    border: `1.5px solid ${isSelected ? '#ffb86c' : isPassed ? 'rgba(192,132,252,0.5)' : 'rgba(255,255,255,0.14)'}`,
                    background: isSelected
                      ? 'linear-gradient(135deg, #7c3aed 0%, #ec4899 55%, #ff8a3d 100%)'
                      : isPassed
                      ? 'rgba(124, 58, 237, 0.25)'
                      : 'rgba(255, 255, 255, 0.05)',
                    color: '#ffffff',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transform: isSelected ? 'translateY(-3px) scale(1.03)' : 'none',
                    boxShadow: isSelected ? '0 14px 28px -10px rgba(255, 94, 108, 0.55)' : 'none',
                    transition: 'all 0.24s ease',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      opacity: 0.85,
                      marginBottom: 4,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <strong style={{ fontSize: '0.84rem', lineHeight: 1.25, display: 'block' }}>
                    {label}
                  </strong>
                </motion.button>
                {idx < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    style={{
                      color: idx < activeStep ? '#ffb86c' : 'rgba(255,255,255,0.35)',
                      fontWeight: 800,
                      fontSize: '1.05rem',
                    }}
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Key Results — Large Numbers & Short Labels */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: 14,
            marginBottom: 26,
          }}
        >
          {RESULTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + idx * 0.08 }}
              style={{
                padding: '22px 16px',
                borderRadius: 22,
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderTop: `4px solid ${item.accent}`,
                textAlign: 'center',
                backdropFilter: 'blur(12px)',
              }}
            >
              <strong
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.7rem, 2.7vw, 2.4rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  marginBottom: 6,
                }}
              >
                <CountUp target={item.value} />
              </strong>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#e5d8ff',
                  lineHeight: 1.35,
                  display: 'block',
                }}
              >
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Collapsible Actual Code Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            onClick={() => setShowCode((v) => !v)}
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid rgba(192, 132, 252, 0.4)',
              background: showCode
                ? 'linear-gradient(135deg, #7c3aed, #ff5e6c)'
                : 'rgba(255, 255, 255, 0.09)',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.22s ease',
            }}
          >
            {showCode ? 'Hide Python Code ▲' : 'View Python Code ▼'}
          </button>

          <AnimatePresence>
            {showCode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28 }}
                style={{ width: 'min(640px, 100%)', overflow: 'hidden' }}
              >
                <pre
                  style={{
                    margin: 0,
                    padding: '16px 20px',
                    borderRadius: 18,
                    background: 'rgba(13, 5, 28, 0.94)',
                    border: '1px solid rgba(192, 132, 252, 0.3)',
                    color: '#f3e8ff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    lineHeight: 1.55,
                    overflowX: 'auto',
                  }}
                >
                  <code>{CODE_TEXT}</code>
                </pre>
                <p
                  style={{
                    margin: '10px 0 0',
                    textAlign: 'center',
                    fontSize: '0.96rem',
                    fontWeight: 600,
                    color: '#f3e8ff',
                  }}
                >
                  This code removes duplicate records and incomplete song entries to prepare a clean dataset for analysis.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideLayout>
  );
}
