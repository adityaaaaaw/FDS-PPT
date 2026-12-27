import React, { useState } from 'react';

function highlightPython(code) {
  return code
    .split('\n')
    .map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('#')) {
        return (
          <div key={idx} className="code-line">
            <span className="line-num">{idx + 1}</span>
            <span className="tok-comment">{line}</span>
          </div>
        );
      }
      const parts = line.split(/(\b(?:import|from|def|return|if|elif|else|in|for|print|len|min|max|round|True|False|None)\b|'[^']*'|"[^"]*")/g);
      return (
        <div key={idx} className="code-line">
          <span className="line-num">{idx + 1}</span>
          <span>
            {parts.map((part, pIdx) => {
              if (/^(import|from|def|return|if|elif|else|in|for|True|False|None)$/.test(part)) {
                return <span key={pIdx} className="tok-kw">{part}</span>;
              }
              if (/^(print|len|min|max|round)$/.test(part)) {
                return <span key={pIdx} className="tok-fn">{part}</span>;
              }
              if (/^['"].*['"]$/.test(part)) {
                return <span key={pIdx} className="tok-str">{part}</span>;
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </span>
        </div>
      );
    });
}

export default function CodeSnippet({ title, code, caption }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div className="code-card">
        <div className="code-card-head">
          <div className="code-dots">
            <span className="dot red" />
            <span className="dot amber" />
            <span className="dot green" />
          </div>
          <span className="code-title">{title}</span>
          <button type="button" className="code-expand-btn" onClick={() => setExpanded(true)}>
            Expand
          </button>
        </div>
        <pre className="code-body">
          <code>{highlightPython(code)}</code>
        </pre>
        {caption && <p className="code-caption">{caption}</p>}
      </div>

      {expanded && (
        <div className="code-modal-backdrop" onClick={() => setExpanded(false)}>
          <div className="code-modal" onClick={(e) => e.stopPropagation()}>
            <div className="code-card-head">
              <span className="code-title">{title}</span>
              <button type="button" className="code-expand-btn" onClick={() => setExpanded(false)}>
                Close ✕
              </button>
            </div>
            <pre className="code-body code-body-lg">
              <code>{highlightPython(code)}</code>
            </pre>
            {caption && <p className="code-caption">{caption}</p>}
          </div>
        </div>
      )}
    </>
  );
}
