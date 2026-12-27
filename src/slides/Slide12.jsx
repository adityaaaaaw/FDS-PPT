import React from 'react';
import SlideLayout from '../components/SlideLayout.jsx';
import D3GroupedBar from '../charts/D3GroupedBar.jsx';
import CodeSnippet from '../components/CodeSnippet.jsx';
import { DECK_DATA } from '../data/deckData.js';

const CODE = `language_analysis[['danceability', 'energy', 'valence']].plot(
    kind='bar',
    figsize=(12, 6)
)

plt.title('Average Audio Features Across Languages - SWARALAYA')
plt.xlabel('Language')
plt.ylabel('Average Score')
plt.xticks(rotation=0)
plt.legend(title='Audio Features')
plt.tight_layout()
plt.show()`;

export default function Slide12() {
  const bestEnergy = [...DECK_DATA.avg_features_by_lang].sort((a, b) => b.energy - a.energy)[0];
  const bestDance = [...DECK_DATA.avg_features_by_lang].sort((a, b) => b.danceability - a.danceability)[0];

  return (
    <SlideLayout slideNumber={12} theme="light">
      <div className="slide-header">
        <span className="slide-kicker">12 • Graph 06 • Notebook Step 12.8</span>
        <h2 className="slide-title">
          Average Audio Features <span className="grad-text-dark">by Language</span>
        </h2>
        <p className="slide-subtitle">
          Comparing mean Danceability, Energy, and Valence across Hindi, Malayalam, Tamil, and Telugu.
        </p>
      </div>

      <div className="grid-2-equal">
        <div className="light-panel" style={{ padding: 14 }}>
          <D3GroupedBar data={DECK_DATA.avg_features_by_lang} light />
          <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'var(--ink-dark-muted)' }}>
            <strong>Observation:</strong> {bestEnergy.language} has the highest average energy ({bestEnergy.energy}), while {bestDance.language} shows the highest average danceability ({bestDance.danceability}).
          </p>
        </div>

        <CodeSnippet
          title="Graph 06 — Avg Features by Language"
          code={CODE}
          caption="This code plots average danceability, energy and valence scores side by side for each language."
        />
      </div>
    </SlideLayout>
  );
}
