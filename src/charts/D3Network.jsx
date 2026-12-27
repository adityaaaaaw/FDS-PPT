import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function D3Network({ seed, neighbors }) {
  const [hovered, setHovered] = useState(null);
  const cx = 250;
  const cy = 175;
  const radius = 122;

  const shortSeed = seed.track_name.replace(/\s*\(From.*?\)/i, '').trim().slice(0, 16);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg viewBox="0 0 500 330" width="100%" style={{ display: 'block' }}>
        <defs>
          <radialGradient id="netGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff5e6c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy - 10} r="148" fill="url(#netGlow)" />
        <circle cx={cx} cy={cy - 10} r={radius} fill="none" stroke="rgba(255,255,255,0.16)" strokeDasharray="5 5" />

        {neighbors.map((n, i) => {
          const angle = (i / neighbors.length) * Math.PI * 2 - Math.PI / 2;
          const nx = cx + Math.cos(angle) * radius;
          const ny = cy - 10 + Math.sin(angle) * radius;
          return (
            <g
              key={n.track_name + i}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHovered(n)}
              onMouseLeave={() => setHovered(null)}
            >
              <motion.line
                x1={cx}
                y1={cy - 10}
                x2={nx}
                y2={ny}
                stroke={hovered === n ? '#ffb86c' : 'rgba(216,180,254,0.72)'}
                strokeWidth={hovered === n ? 2.8 : 1.8}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
              />
              <motion.circle
                cx={nx}
                cy={ny}
                r={hovered === n ? 33 : 29}
                fill="#4c1d95"
                stroke="#ffb86c"
                strokeWidth="2.4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.25 + i * 0.08 }}
              />
              <text x={nx} y={ny - 2} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
                {n.similarity}%
              </text>
              <text x={nx} y={ny + 10} textAnchor="middle" fill="#ffd3b6" fontSize="7.8" fontWeight="600">
                {n.language}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy - 10} r="42" fill="#7c3aed" stroke="#ffffff" strokeWidth="2.8" />
        <text x={cx} y={cy - 14} textAnchor="middle" fill="#ffd3b6" fontSize="8" fontWeight="700">
          SEED TRACK
        </text>
        <text x={cx} y={cy} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
          {shortSeed}
        </text>
      </svg>

      <div
        className="glass-panel"
        style={{ padding: '10px 14px', marginTop: 6, fontSize: '0.8rem', minHeight: 52 }}
      >
        {hovered ? (
          <>
            <strong>{hovered.track_name}</strong> — {hovered.artist_name}
            <div style={{ color: '#ffb86c', fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
              {hovered.language} • {hovered.mood} • {hovered.similarity}% cosine similarity
            </div>
          </>
        ) : (
          <span style={{ color: 'var(--ink-muted)' }}>
            Hover any neighbor node to inspect real cosine similarity output for <strong>{seed.track_name}</strong>.
          </span>
        )}
      </div>
    </div>
  );
}
