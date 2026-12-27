import React from 'react';

export default function Navigation({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  onOpenOverview,
  isFullscreen,
  onToggleFullscreen,
}) {
  return (
    <nav className="deck-nav" aria-label="Slide navigation">
      <button
        type="button"
        className="nav-btn"
        onClick={onPrev}
        disabled={currentIndex === 0}
        aria-label="Previous slide"
      >
        ← Prev
      </button>

      <button
        type="button"
        className="nav-counter-btn"
        onClick={onOpenOverview}
        title="Open slide overview"
      >
        {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
      </button>

      <button
        type="button"
        className="nav-btn"
        onClick={onNext}
        disabled={currentIndex >= totalSlides - 1}
        aria-label="Next slide"
      >
        Next →
      </button>

      <span className="nav-divider" />

      <button
        type="button"
        className="nav-btn nav-icon-btn"
        onClick={onOpenOverview}
        title="Slide overview grid"
        aria-label="Open slide overview"
      >
        Slides
      </button>

      <button
        type="button"
        className="nav-btn nav-icon-btn"
        onClick={onToggleFullscreen}
        title={isFullscreen ? 'Exit fullscreen (Esc)' : 'Enter fullscreen'}
        aria-label="Toggle fullscreen"
      >
        {isFullscreen ? 'Exit FS' : 'Present'}
      </button>
    </nav>
  );
}
