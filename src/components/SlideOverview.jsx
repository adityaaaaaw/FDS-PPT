import React from 'react';

export const SLIDE_TITLES = [
  'Title — SWARALAYA (LG-10)',
  'Problem Statement',
  'Dataset Structure',
  'Project Abstract',
  'Data Cleaning & Preprocessing',
  'Error Handling',
  'Graph 01 — Top 10 Popular Songs',
  'Graph 02 — Language Distribution',
  'Graph 03 — Mood Distribution',
  'Graph 04 — Audio Feature Distributions',
  'Graph 05 — Correlation Heatmap',
  'Graph 06 — Avg Features by Language',
  'Graph 07 — Avg Popularity by Language',
  'Graph 08 — Energy vs Popularity',
  'Conclusion',
  'Thank You',
];

export default function SlideOverview({ open, currentIndex, onSelect, onClose }) {
  if (!open) return null;

  return (
    <div className="overview-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Slide overview">
      <div className="overview-panel" onClick={(e) => e.stopPropagation()}>
        <div className="overview-head">
          <div>
            <h3>SWARALAYA — LG-10 Slide Map</h3>
            <p>Jump directly to any slide (01–16)</p>
          </div>
          <button type="button" className="nav-btn" onClick={onClose}>Close ✕</button>
        </div>
        <div className="overview-grid">
          {SLIDE_TITLES.map((title, idx) => (
            <button
              key={idx}
              type="button"
              className={`overview-tile ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => {
                onSelect(idx);
                onClose();
              }}
            >
              <span className="tile-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="tile-title">{title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
