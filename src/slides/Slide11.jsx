import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3Heatmap from '../charts/D3Heatmap.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `audio_features = [
    'danceability', 'energy', 'loudness',
    'speechiness', 'acousticness',
    'instrumentalness', 'liveness',
    'valence', 'tempo'
]
correlation_matrix = swaralaya_clean[audio_features].corr()
sns.heatmap(correlation_matrix, annot=True, cmap='coolwarm', fmt='.2f')`;

export default function Slide11() {
  const { features, values } = DECK_DATA.correlation;
  const idx = (n) => features.indexOf(n);

  return (
    <SlideLayout slideNumber={11}>
      <div className="slide-header">
        <span className="slide-kicker">11 • Graph 05 • Notebook Step 12.6</span>
        <h2 className="slide-title">
          Audio Feature <span className="grad-text">Correlation Heatmap</span>
        </h2>
        <p className="slide-subtitle">
          Hover over any cell to reveal Feature 1, Feature 2, and the exact computed Pearson correlation coefficient.
        </p>
      </div>

      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 12 }}>
          <D3Heatmap features={features} values={values} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="glass-panel" style={{ padding: 14 }}>
            <h4 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', color: '#ffb86c' }}>
              Reading Correlation
            </h4>
            <p style={{ margin: '0 0 6px', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              <strong>Positive (+1):</strong> features rise together. <strong>Negative (−1):</strong> one rises as the other falls.
            </p>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#f3e8ff' }}>
              <strong>Key Observations:</strong> Energy &amp; Loudness (r = {values[idx('energy')][idx('loudness')].toFixed(2)}) correlate strongly positive; Energy &amp; Acousticness (r = {values[idx('energy')][idx('acousticness')].toFixed(2)}) correlate strongly negative.
            </p>
          </div>

          <CodeSnippet
            title="Graph 05 — Correlation Heatmap"
            code={CODE}
            caption="This code computes pairwise correlations across nine numerical audio features and visualises them as a heatmap."
          />
        </div>
      </div>
    </SlideLayout>
  );
}
