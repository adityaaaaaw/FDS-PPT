import React from 'react';
import { motion } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const HIGHLIGHTS = [
  { title: 'Multilingual Dataset', sentence: 'Explored 18,952 Spotify songs across four Indian languages.' },
  { title: 'Clean & Reliable Data', sentence: 'Verified unique track IDs and handled missing audio values.' },
  { title: 'Mood & Feature Insights', sentence: 'Classified moods and uncovered real audio-feature relationships.' },
  { title: 'Smart Recommendations', sentence: 'Used StandardScaler and cosine KNN to match similar songs.' },
];

export default function Slide15() {
  return (
    <SlideLayout slideNumber={15} theme="light">
      <div className="slide-header" style={{ marginBottom: 28 }}>
        <span className="slide-kicker">15 • CONCLUSION</span>
        <h2 className="slide-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)' }}>
          What We Discovered <span className="grad-text-dark">Through SWARALAYA</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18, marginBottom: 24 }}>
        {HIGHLIGHTS.map((h, idx) => (
          <motion.div
            key={h.title}
            className="light-panel"
            style={{
              background: '#ffffff',
              borderLeft: `5px solid ${idx % 2 === 0 ? '#7c3aed' : '#ff5e6c'}`,
              padding: '24px 26px',
            }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: '0 0 6px', color: '#1b0d33' }}>
              {h.title}
            </h3>
            <p style={{ margin: 0, fontSize: '0.98rem', color: '#433262' }}>{h.sentence}</p>
          </motion.div>
        ))}
      </div>

      <div
        className="light-panel"
        style={{
          background: 'linear-gradient(135deg, #2d1056 0%, #6d28d9 58%, #ff5e6c 140%)',
          color: '#ffffff',
          textAlign: 'center',
          padding: '22px 28px',
        }}
      >
        <p style={{ margin: 0, fontSize: '1.08rem', fontWeight: 600 }}>
          Combining data science and music analysis turns raw audio catalogs into clear, enjoyable discovery.
        </p>
      </div>
    </SlideLayout>
  );
}
