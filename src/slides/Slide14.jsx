import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3ScatterPlot from '../charts/D3ScatterPlot.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `plt.figure(figsize=(10, 6))

sns.scatterplot(
    data=swaralaya_clean,
    x='energy',
    y='popularity',
    alpha=0.4
)

plt.title('Energy vs Popularity - SWARALAYA')
plt.xlabel('Energy')
plt.ylabel('Popularity')
plt.tight_layout()
plt.show()`;

export default function Slide14() {
  return (
    <SlideLayout slideNumber={14}>
      <div className="slide-header">
        <span className="slide-kicker">14 • Graph 08 • Notebook Step 12.11</span>
        <h2 className="slide-title">
          Energy vs <span className="grad-text">Song Popularity</span>
        </h2>
        <p className="slide-subtitle">
          Each dot represents a track (900-song sample plotted; Pearson r = <strong>{DECK_DATA.energy_pop_corr}</strong> computed across all {DECK_DATA.total_valid_ep.toLocaleString('en-IN')} valid songs).
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="glass-panel" style={{ padding: 14 }}>
          <D3ScatterPlot data={DECK_DATA.energy_vs_pop} />
          <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: '#ffd3b6' }}>
            <strong>Observation:</strong> Points span across all energy levels with very weak linear correlation (r = {DECK_DATA.energy_pop_corr}) — high energy alone does not determine popularity.
          </p>
        </div>

        <CodeSnippet
          title="Graph 08 — Energy vs Popularity"
          code={CODE}
          caption="This code draws a scatter plot to check whether song energy shows any visual relationship with popularity."
        />
      </div>
    </SlideLayout>
  );
}
