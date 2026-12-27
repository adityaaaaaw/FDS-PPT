import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const ERR_CODE = `audio_data = audio_data.fillna(audio_data.median())

scaler = StandardScaler()
audio_scaled = scaler.fit_transform(audio_data)`;

const STAGES = [
  {
    tag: '01 • ERROR',
    title: 'Missing Audio Values',
    sentence: 'Six rows had missing numbers that break scaling and NearestNeighbors.',
    accent: '#ff5e6c',
  },
  {
    tag: '02 • HANDLING',
    title: 'Median Imputation',
    sentence: 'Empty values were filled with the median of each audio feature.',
    accent: '#ff8a3d',
  },
  {
    tag: '03 • RESULT',
    title: 'Reliable Recommendations',
    sentence: 'All audio features now have zero missing values before scaling.',
    accent: '#7c3aed',
  },
];

export default function Slide06() {
  const [showCode, setShowCode] = useState(false);

  return (
    <SlideLayout slideNumber={6} theme="light">
      <div className="slide-header" style={{ marginBottom: 28 }}>
        <span className="slide-kicker">06 • ERROR HANDLING</span>
        <h2 className="slide-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)' }}>
          Handling Errors &amp; Ensuring <span className="grad-text-dark">Reliable Recommendations</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20, marginBottom: 28 }}>
        {STAGES.map((st, idx) => (
          <motion.div
            key={st.tag}
            className="light-panel"
            style={{
              background: '#ffffff',
              borderTop: `5px solid ${st.accent}`,
              padding: '28px 24px',
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.12 }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: st.accent }}>
              {st.tag}
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '10px 0 10px', color: '#1b0d33' }}>
              {st.title}
            </h3>
            <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.55, color: '#433262' }}>
              {st.sentence}
            </p>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <button
          type="button"
          onClick={() => setShowCode((v) => !v)}
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            border: 0,
            background: 'linear-gradient(135deg, #7c3aed, #ff5e6c)',
            color: '#fff',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            fontWeight: 700,
            cursor: 'pointer',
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
              style={{ width: 'min(620px, 100%)', overflow: 'hidden' }}
            >
              <pre
                style={{
                  margin: 0,
                  padding: '16px 20px',
                  borderRadius: 18,
                  background: '#140628',
                  color: '#f3e8ff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  lineHeight: 1.55,
                  overflowX: 'auto',
                }}
              >
                <code>{ERR_CODE}</code>
              </pre>
              <p
                style={{
                  margin: '10px 0 0',
                  textAlign: 'center',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  color: '#1b0d33',
                }}
              >
                This code fills missing audio values with each column&apos;s median and scales every feature before building the recommendation model.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideLayout>
  );
}
