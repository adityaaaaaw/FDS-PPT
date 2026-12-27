import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const COLORS = {
  danceability: '#ff5e6c',
  energy: '#7c3aed',
  valence: '#ff8a3d',
  acousticness: '#c084fc',
};

function MiniHist({ feature, data, onHover, onLeave }) {
  const ref = useRef(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 270;
    const height = 138;
    const margin = { top: 20, right: 10, bottom: 26, left: 38 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    const x = d3.scaleBand().domain(data.bins.map((b) => `${b.x0}`)).range([0, innerW]).padding(0.1);
    const y = d3.scaleLinear().domain([0, d3.max(data.bins, (b) => b.count) * 1.15]).range([innerH, 0]);

    svg.append('text')
      .attr('x', margin.left)
      .attr('y', 13)
      .attr('fill', '#fff')
      .attr('font-size', '11px')
      .attr('font-weight', '700')
      .text(`${feature.charAt(0).toUpperCase() + feature.slice(1)} (mean ${data.mean})`);

    g.append('g')
      .call(d3.axisLeft(y).ticks(3).tickSize(-innerW))
      .call((a) => a.select('.domain').remove())
      .call((a) => a.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.08)'))
      .selectAll('text')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '8.5px');

    g.append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x).tickValues(['0', '0.25', '0.5', '0.75', '0.95']))
      .call((a) => a.select('.domain').attr('stroke', 'rgba(255,255,255,0.16)'))
      .selectAll('text')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '8.5px');

    const t = d3.transition().duration(650);

    g.selectAll('rect')
      .data(data.bins)
      .enter()
      .append('rect')
      .attr('x', (b) => x(`${b.x0}`))
      .attr('width', x.bandwidth())
      .attr('rx', 2)
      .attr('fill', COLORS[feature] || '#c084fc')
      .attr('y', innerH)
      .attr('height', 0)
      .on('mousemove', (event, b) => onHover(event, feature, b))
      .on('mouseleave', onLeave)
      .transition(t)
      .attr('y', (b) => y(b.count))
      .attr('height', (b) => innerH - y(b.count));
  }, [feature, data, onHover, onLeave]);

  return <svg ref={ref} viewBox="0 0 270 138" width="100%" style={{ display: 'block' }} />;
}

export default function D3HistogramGrid({ histograms }) {
  const [tip, setTip] = useState(null);
  const features = ['danceability', 'energy', 'valence', 'acousticness'];

  const handleHover = (event, feature, bin) => {
    setTip({
      x: event.clientX + 12,
      y: event.clientY - 12,
      title: `${feature.charAt(0).toUpperCase() + feature.slice(1)} (${bin.x0}–${bin.x1})`,
      detail: `${bin.count.toLocaleString('en-IN')} songs`,
    });
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {features.map((feat) => (
          <div
            key={feat}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 14,
              padding: '6px 8px',
            }}
          >
            <MiniHist
              feature={feat}
              data={histograms[feat]}
              onHover={handleHover}
              onLeave={() => setTip(null)}
            />
          </div>
        ))}
      </div>
      {tip && (
        <div className="d3-tooltip" style={{ left: tip.x, top: tip.y }}>
          <strong>{tip.title}</strong>
          <div>{tip.detail}</div>
        </div>
      )}
    </div>
  );
}
