import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SlideLayout from '../components/SlideLayout.jsx';

const GROUPS = [
  {
    name: 'Track Identification',
    fields: [
      { key: 'track_id', type: 'Identifier', desc: 'Unique Spotify ID for each song.' },
      { key: 'track_name', type: 'Identifier', desc: 'Song title.' },
      { key: 'artist_name', type: 'Identifier', desc: 'Singer or composer name.' },
      { key: 'album_name', type: 'Identifier', desc: 'Album or movie name.' },
      { key: 'artwork_url', type: 'Identifier', desc: 'Cover image link.' },
      { key: 'track_url', type: 'Identifier', desc: 'Spotify track link.' },
    ],
  },
  {
    name: 'Music Information',
    fields: [
      { key: 'language', type: 'Categorical', desc: 'Tamil, Hindi, Telugu, or Malayalam.' },
      { key: 'year', type: 'Numerical', desc: 'Song release year.' },
      { key: 'popularity', type: 'Numerical', desc: 'Spotify popularity score (0–100).' },
      { key: 'duration_ms', type: 'Numerical', desc: 'Track length in milliseconds.' },
    ],
  },
  {
    name: 'Classification',
    fields: [
      { key: 'mood_category', type: 'Categorical', desc: 'Four-quadrant mood label.' },
      { key: 'mood', type: 'Categorical', desc: 'Core mood: Happy, Neutral, or Sad.' },
    ],
  },
  {
    name: 'Audio Features',
    fields: [
      { key: 'acousticness', type: 'Numerical', desc: 'How acoustic a song sounds (0–1).' },
      { key: 'danceability', type: 'Numerical', desc: 'How easy it is to dance to (0–1).' },
      { key: 'energy', type: 'Numerical', desc: 'Intensity and activity level (0–1).' },
      { key: 'instrumentalness', type: 'Numerical', desc: 'Absence of vocals (0–1).' },
      { key: 'key', type: 'Numerical', desc: 'Musical key of the song.' },
      { key: 'liveness', type: 'Numerical', desc: 'Presence of a live audience.' },
      { key: 'loudness', type: 'Numerical', desc: 'Overall volume in decibels (dB).' },
      { key: 'mode', type: 'Categorical', desc: 'Major (1) or minor (0) scale.' },
      { key: 'speechiness', type: 'Numerical', desc: 'Presence of spoken words.' },
      { key: 'tempo', type: 'Numerical', desc: 'Speed in beats per minute (BPM).' },
      { key: 'time_signature', type: 'Numerical', desc: 'Beats per musical bar.' },
      { key: 'valence', type: 'Numerical', desc: 'Musical positivity (0–1).' },
    ],
  },
];

const TYPE_STYLE = {
  Identifier: { bg: '#ede9fe', color: '#5b21b6' },
  Categorical: { bg: '#ffedd5', color: '#c2410c' },
  Numerical: { bg: '#fce7f3', color: '#be185d' },
};

export default function Slide03() {
  const [selected, setSelected] = useState(GROUPS[3].fields[11]);

  return (
    <SlideLayout slideNumber={3}>
      <div className="slide-header" style={{ marginBottom: 20 }}>
        <span className="slide-kicker">03 • DATASET STRUCTURE</span>
        <h2 className="slide-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)' }}>
          Understanding Our <span className="grad-text">Dataset</span>
        </h2>
        <p className="slide-subtitle">
          Click any of the 24 real columns to see its role.
          <span style={{ marginLeft: 12, color: '#c4b5fd' }}>● Identifier</span>
          <span style={{ marginLeft: 10, color: '#fdba74' }}>● Categorical</span>
          <span style={{ marginLeft: 10, color: '#f9a8d4' }}>● Numerical</span>
        </p>
      </div>

      <div className="grid-2-equal" style={{ gap: 14 }}>
        {GROUPS.map((g, gi) => (
          <motion.div
            key={g.name}
            className="glass-panel"
            style={{ padding: '16px 18px' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.06 }}
          >
            <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: '#ffb86c' }}>
              {g.name}
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {g.fields.map((f) => {
                const st = TYPE_STYLE[f.type];
                const isActive = selected.key === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setSelected(f)}
                    onMouseEnter={() => setSelected(f)}
                    style={{
                      border: isActive ? '2px solid #fff' : '1px solid transparent',
                      background: isActive ? 'linear-gradient(135deg,#7c3aed,#ff5e6c)' : st.bg,
                      color: isActive ? '#fff' : st.color,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      padding: '5px 10px',
                      borderRadius: 999,
                      cursor: 'pointer',
                    }}
                  >
                    {f.key}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel" style={{ marginTop: 16, borderLeft: '5px solid #ff8a3d', padding: '16px 22px' }}>
        <h3 style={{ margin: '0 0 4px', fontFamily: 'var(--font-mono)', fontSize: '1.15rem', color: '#ffb86c' }}>
          {selected.key} ({selected.type})
        </h3>
        <p style={{ margin: 0, fontSize: '1rem', color: '#f3e8ff' }}>{selected.desc}</p>
      </div>
    </SlideLayout>
  );
}
