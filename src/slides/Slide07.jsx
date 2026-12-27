import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3BarChart from '../charts/D3BarChart.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `plt.figure(figsize=(12, 6))

sns.barplot(
    data=top_songs,
    x='popularity',
    y='track_name'
)

plt.title('Top 10 Most Popular Songs - SWARALAYA')
plt.xlabel('Popularity')
plt.ylabel('Song Name')
plt.show()`;

export default function Slide07() {
  const data = DECK_DATA.top10.map((s) => ({
    label: s.track_name.replace(/\s*\(From.*?\)/i, '').slice(0, 18),
    value: s.popularity,
    detail: `${s.track_name} — ${s.artist_name} (${s.language}) • Pop: ${s.popularity}`,
  }));

  return (
    <SlideLayout slideNumber={7}>
      <div className="slide-header">
        <span className="slide-kicker">07 • Graph 01 • Notebook Step 12.2</span>
        <h2 className="slide-title">
          Top 10 Most <span className="grad-text">Popular Songs</span>
        </h2>
        <p className="slide-subtitle">
          Horizontal bar chart comparing the highest Spotify popularity scores in the dataset.
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="glass-panel" style={{ padding: 14 }}>
          <D3BarChart
            data={data}
            horizontal
            height={300}
            maxDomain={95}
            colors={['#ff5e6c', '#ff8a3d', '#ec4899', '#c084fc', '#7c3aed']}
          />
          <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: '#ffd3b6' }}>
            <strong>Observation:</strong> {DECK_DATA.top10[0].track_name} leads with a popularity score of {DECK_DATA.top10[0].popularity}/100.
          </p>
        </div>

        <CodeSnippet
          title="Graph 01 — Top 10 Popular Songs"
          code={CODE}
          caption="This code plots the ten highest-scoring songs by their Spotify popularity index."
        />
      </div>
    </SlideLayout>
  );
}
