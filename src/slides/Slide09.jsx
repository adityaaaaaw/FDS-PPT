import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3BarChart from '../charts/D3BarChart.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `mood_counts = swaralaya_clean['mood_category'].value_counts()

plt.figure(figsize=(9, 6))

sns.barplot(
    x=mood_counts.index,
    y=mood_counts.values
)

plt.title('Mood Distribution - SWARALAYA')
plt.xlabel('Mood Category')
plt.ylabel('Number of Songs')
plt.xticks(rotation=20)
plt.tight_layout()
plt.show()`;

export default function Slide09() {
  const data = DECK_DATA.mood_categories.map((m) => ({
    label: m.category,
    value: m.count,
    detail: `${m.count.toLocaleString('en-IN')} songs (${m.pct}%)`,
  }));

  return (
    <SlideLayout slideNumber={9}>
      <div className="slide-header">
        <span className="slide-kicker">09 • Graph 03 • Notebook Step 12.4</span>
        <h2 className="slide-title">
          Mood <span className="grad-text">Distribution</span>
        </h2>
        <p className="slide-subtitle">
          Distribution across all four energy-valence mood categories in <code>final_dataset.csv</code>.
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="glass-panel" style={{ padding: 14 }}>
          <D3BarChart
            data={data}
            height={275}
            colors={['#ff8a3d', '#ff5e6c', '#7c3aed', '#c084fc']}
          />
          <p style={{ margin: '8px 0 0', fontSize: '0.8rem', color: '#ffd3b6' }}>
            <strong>Observation:</strong> Happy &amp; Energetic is the largest category (9,751 songs), while Happy &amp; Calm is the smallest (2,505 songs).
          </p>
        </div>

        <CodeSnippet
          title="Graph 03 — Mood Distribution"
          code={CODE}
          caption="This code counts songs in each mood category to compare how often each musical mood appears."
        />
      </div>
    </SlideLayout>
  );
}
