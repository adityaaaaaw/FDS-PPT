import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3BarChart from '../charts/D3BarChart.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `plt.figure(figsize=(10, 6))

sns.barplot(
    x=popularity_by_language.index,
    y=popularity_by_language.values
)

plt.title('Average Song Popularity by Language - SWARALAYA')
plt.xlabel('Language')
plt.ylabel('Average Popularity')
plt.xticks(rotation=30)
plt.tight_layout()
plt.show()`;

export default function Slide13() {
  const data = DECK_DATA.avg_pop_by_lang.map((l) => ({
    label: l.language,
    value: l.avg_popularity,
    detail: `Mean Spotify Popularity: ${l.avg_popularity} / 100`,
  }));

  return (
    <SlideLayout slideNumber={13} theme="light">
      <div className="slide-header">
        <span className="slide-kicker">13 • Graph 07 • Notebook Step 12.10</span>
        <h2 className="slide-title">
          Average Song Popularity <span className="grad-text-dark">by Language</span>
        </h2>
        <p className="slide-subtitle">
          Note: Spotify popularity is a 0–100 platform visibility score, not a direct streaming count.
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="light-panel" style={{ padding: 14 }}>
          <D3BarChart
            data={data}
            light
            maxDomain={24}
            height={275}
            colors={['#ff5e6c', '#ff8a3d', '#7c3aed', '#c084fc']}
          />
          <p style={{ margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ink-dark-muted)' }}>
            <strong>Observation:</strong> Hindi records the highest average popularity (18.20), followed by Telugu (14.32), Tamil (11.91), and Malayalam (7.32).
          </p>
        </div>

        <CodeSnippet
          title="Graph 07 — Avg Popularity by Language"
          code={CODE}
          caption="This code creates a bar chart comparing the average Spotify popularity score of each language."
        />
      </div>
    </SlideLayout>
  );
}
