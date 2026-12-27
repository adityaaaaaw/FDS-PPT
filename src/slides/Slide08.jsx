import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3BarChart from '../charts/D3BarChart.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `language_counts = swaralaya_clean['language'].value_counts()

plt.figure(figsize=(10, 6))

sns.barplot(
    x=language_counts.index,
    y=language_counts.values
)

plt.title('Language-wise Song Distribution - SWARALAYA')
plt.xlabel('Language')
plt.ylabel('Number of Songs')
plt.xticks(rotation=45)
plt.show()`;

export default function Slide08() {
  const data = DECK_DATA.languages.map((l) => ({
    label: l.language,
    value: l.count,
    detail: `${l.count.toLocaleString('en-IN')} songs (${l.pct}%)`,
  }));

  return (
    <SlideLayout slideNumber={8} theme="light">
      <div className="slide-header">
        <span className="slide-kicker">08 • Graph 02 • Notebook Step 12.3</span>
        <h2 className="slide-title">
          Language-wise <span className="grad-text-dark">Song Distribution</span>
        </h2>
        <p className="slide-subtitle">
          Number of songs available across Tamil, Hindi, Telugu, and Malayalam in the cleaned dataset.
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="light-panel" style={{ padding: 14 }}>
          <D3BarChart
            data={data}
            light
            height={275}
            colors={['#7c3aed', '#ff5e6c', '#ff8a3d', '#c084fc']}
          />
          <p style={{ margin: '8px 0 0', fontSize: '0.8rem', color: 'var(--ink-dark-muted)' }}>
            <strong>Observation:</strong> Tamil (12,609 • 66.53%) and Hindi (5,740 • 30.29%) form over 96% of the catalog, while Telugu (321) and Malayalam (282) are smaller segments.
          </p>
        </div>

        <CodeSnippet
          title="Graph 02 — Language-wise Distribution"
          code={CODE}
          caption="This code counts how many songs belong to each language and displays them in a bar chart."
        />
      </div>
    </SlideLayout>
  );
}
