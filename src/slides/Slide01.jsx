import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SlideLayout from '../components/SlideLayout.jsx';
import ThreeVinyl from '../components/ThreeVinyl.jsx';

const MEMBERS = [
  'ADITYA – 252U1R5005',
  'MANOHAR – 252U1R5069',
  'PAVAN – 252U1R5060',
  'SANATH – 252U1R5070',
];

export default function Slide01({ onNext }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.s1-anim', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <SlideLayout slideNumber={1}>
      <div className="hero-slide-grid" ref={ref} style={{ gridTemplateColumns: 'minmax(0, 1.32fr) minmax(0, 0.68fr)', gap: 16 }}>
        <div style={{ minWidth: 0, overflow: 'visible' }}>
          <h1
            className="grad-text s1-anim"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.3rem, 4.35vw, 4.1rem)',
              fontWeight: 800,
              letterSpacing: '0.015em',
              lineHeight: 1.02,
              margin: '0 0 12px',
              paddingRight: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            SWARALAYA
          </h1>
          <p
            className="s1-anim"
            style={{
              margin: '0 0 14px',
              fontSize: 'clamp(1.05rem, 1.85vw, 1.38rem)',
              fontWeight: 600,
              color: '#f3e8ff',
            }}
          >
            Indian Music Trend and Mood Analysis
          </p>

          <div
            className="s1-anim"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 15px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, rgba(124,58,237,0.45), rgba(255,94,108,0.35))',
              border: '1px solid rgba(255,255,255,0.2)',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '0.84rem',
              letterSpacing: '0.06em',
              marginBottom: 16,
            }}
          >
            <span>By LG-10</span>
            <span className="soundwave-bars" aria-hidden="true">
              <span /><span /><span /><span /><span />
            </span>
          </div>

          <div
            className="s1-anim"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 8,
              maxWidth: 460,
              marginBottom: 20,
            }}
          >
            {MEMBERS.map((m) => (
              <div
                key={m}
                style={{
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#fff',
                }}
              >
                {m}
              </div>
            ))}
          </div>

          <button type="button" className="cta-btn s1-anim" onClick={onNext}>
            Start Presentation →
          </button>
        </div>

        <div className="vinyl-stage" style={{ height: 370 }}>
          <ThreeVinyl size={370} />
        </div>
      </div>
    </SlideLayout>
  );
}
