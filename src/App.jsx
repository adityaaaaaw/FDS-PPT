import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import Navigation from './components/Navigation.jsx';
import SlideOverview from './components/SlideOverview.jsx';
import { SlideEditProvider, useSlideEdit } from './components/SlideEditContext.jsx';

import Slide01 from './slides/Slide01.jsx';
import Slide02 from './slides/Slide02.jsx';
import Slide03 from './slides/Slide03.jsx';
import Slide04 from './slides/Slide04.jsx';
import Slide05 from './slides/Slide05.jsx';
import Slide06 from './slides/Slide06.jsx';
import Slide07 from './slides/Slide07.jsx';
import Slide08 from './slides/Slide08.jsx';
import Slide09 from './slides/Slide09.jsx';
import Slide10 from './slides/Slide10.jsx';
import Slide11 from './slides/Slide11.jsx';
import Slide12 from './slides/Slide12.jsx';
import Slide13 from './slides/Slide13.jsx';
import Slide14 from './slides/Slide14.jsx';
import Slide15 from './slides/Slide15.jsx';
import Slide16 from './slides/Slide16.jsx';

const SLIDES = [
  Slide01, Slide02, Slide03, Slide04,
  Slide05, Slide06, Slide07, Slide08,
  Slide09, Slide10, Slide11, Slide12,
  Slide13, Slide14, Slide15, Slide16,
];

function DeckApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef(null);
  const { editingSlide, cancelEdit } = useSlideEdit();

  const goPrev = useCallback(() => {
    cancelEdit();
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, [cancelEdit]);

  const goNext = useCallback(() => {
    cancelEdit();
    setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
  }, [cancelEdit]);

  const goToSlide = useCallback((index) => {
    cancelEdit();
    setCurrentIndex(Math.max(0, Math.min(SLIDES.length - 1, index)));
  }, [cancelEdit]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOverviewOpen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
        return;
      }
      if (overviewOpen || editingSlide !== null) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        goToSlide(0);
      } else if (e.key === 'End') {
        goToSlide(SLIDES.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSlide, overviewOpen, editingSlide]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 60) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const ActiveSlide = SLIDES[currentIndex];

  return (
    <div className="deck-root" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <AnimatedBackground />
      <ProgressBar currentIndex={currentIndex} totalSlides={SLIDES.length} />

      <main className="slide-stage">
        <AnimatePresence mode="wait">
          <ActiveSlide key={currentIndex} onNext={goNext} onGoTo={goToSlide} />
        </AnimatePresence>
      </main>

      <Navigation
        currentIndex={currentIndex}
        totalSlides={SLIDES.length}
        onPrev={goPrev}
        onNext={goNext}
        onOpenOverview={() => setOverviewOpen(true)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <SlideOverview
        open={overviewOpen}
        currentIndex={currentIndex}
        onSelect={goToSlide}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <SlideEditProvider>
      <DeckApp />
    </SlideEditProvider>
  );
}
