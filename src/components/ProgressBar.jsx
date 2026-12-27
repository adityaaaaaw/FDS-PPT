import React from 'react';

export default function ProgressBar({ currentIndex, totalSlides }) {
  const pct = totalSlides > 0 ? ((currentIndex + 1) / totalSlides) * 100 : 0;
  return (
    <div className="progress-bar-track" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalSlides}>
      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
