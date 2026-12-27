import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3HistogramGrid from '../charts/D3HistogramGrid.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `audio_features = [
    'danceability', 'energy',
    'valence', 'acousticness'
]

plt.figure(figsize=(12, 8))
for i, feature in enumerate(audio_features):
    plt.subplot(2, 2, i + 1)
    sns.histplot(swaralaya_clean[feature], bins=20, kde=True)
    plt.title(feature.capitalize())
plt.tight_layout()
plt.show()`;

export default function Slide10() {
  return (
    <SlideLayout slideNumber={10}>
      <div className="slide-header">
        <span className="slide-kicker">10 • Graph 04 • Notebook Step 12.5</span>
        <h2 className="slide-title">
          Audio Feature <span className="grad-text">Distribution</span>
        </h2>
        <p className="slide-subtitle">
          20-bin histograms showing how Danceability, Energy, Valence, and Acousticness are distributed across songs.
        </p>
      </div>

      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 12 }}>
          <D3HistogramGrid histograms={DECK_DATA.histograms_20} />
          <p style={{ margin: '8px 0 0', fontSize: '0.79rem', color: '#ffd3b6' }}>
            <strong>Observation:</strong> Energy, danceability, and valence cluster around mid-to-high values, whereas acousticness is strongly skewed toward lower values.
          </p>
        </div>

        <CodeSnippet
          title="Graph 04 — Audio Feature Histograms"
          code={CODE}
          caption="This code loops through four key audio features to plot 20-bin histograms showing their value distributions."
        />
      </div>
    </SlideLayout>
  );
}
