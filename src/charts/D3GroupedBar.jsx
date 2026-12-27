import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const SERIES = [
  { key: 'danceability', label: 'Danceability', color: '#ff5e6c' },
  { key: 'energy', label: 'Energy', color: '#7c3aed' },
  { key: 'valence', label: 'Valence', color: '#ff8a3d' },
];

export default function D3GroupedBar({ data, light = false }) {
  const ref = useRef(null);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 560;
    const height = 295;
    const margin = { top: 34, right: 18, bottom: 38, left: 48 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    const axisColor = light ? '#523d73' : '#d8c8f2';
    const gridColor = light ? 'rgba(124,58,237,0.12)' : 'rgba(255,255,255,0.12)';

    const x0 = d3.scaleBand().domain(data.map((d) => d.language)).range([0, innerW]).padding(0.22);
    const x1 = d3.scaleBand().domain(SERIES.map((s) => s.key)).range([0, x0.bandwidth()]).padding(0.08);
    const y = d3.scaleLinear().domain([0, 0.85]).range([innerH, 0]);

    // Legend
    const leg = svg.append('g').attr('transform', `translate(${margin.left}, 12)`);
    SERIES.forEach((s, i) => {
      const lg = leg.append('g').attr('transform', `translate(${i * 120}, 0)`);
      lg.append('rect').attr('width', 12).attr('height', 12).attr('rx', 3).attr('fill', s.color);
      lg.append('text').attr('x', 17).attr('y', 10).attr('fill', axisColor).attr('font-size', '11px').attr('font-weight', '700').text(s.label);
    });

    g.append('g')
      .call(d3.axisLeft(y).ticks(5).tickSize(-innerW))
      .call((a) => a.select('.domain').remove())
      .call((a) => a.selectAll('.tick line').attr('stroke', gridColor))
      .selectAll('text')
      .attr('fill', axisColor)
      .attr('font-size', '11px');

    g.append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x0).tickSize(0))
      .call((a) => a.select('.domain').attr('stroke', gridColor))
      .selectAll('text')
      .attr('fill', axisColor)
      .attr('font-size', '12px')
      .attr('font-weight', '700');

    const group = g.selectAll('.lang-g')
      .data(data)
      .enter()
      .append('g')
      .attr('transform', (d) => `translate(${x0(d.language)},0)`);

    const t = d3.transition().duration(700).ease(d3.easeCubicOut);

    group.selectAll('rect')
      .data((d) => SERIES.map((s) => ({ language: d.language, metric: s.label, key: s.key, color: s.color, value: d[s.key] })))
      .enter()
      .append('rect')
      .attr('x', (d) => x1(d.key))
      .attr('width', x1.bandwidth())
      .attr('rx', 6)
      .attr('fill', (d) => d.color)
      .attr('y', innerH)
      .attr('height', 0)
      .on('mousemove', (event, d) => {
        setTip({ x: event.clientX + 12, y: event.clientY - 12, ...d });
      })
      .on('mouseleave', () => setTip(null))
      .transition(t)
      .attr('y', (d) => y(d.value))
      .attr('height', (d) => innerH - y(d.value));
  }, [data, light]);

  return (
    <div style={{ position: 'relative' }}>
      <svg ref={ref} viewBox="0 0 560 295" width="100%" style={{ display: 'block' }} />
      {tip && (
        <div className="d3-tooltip" style={{ left: tip.x, top: tip.y }}>
          <strong>{tip.language} — {tip.metric}</strong>
          <div>Average score: {tip.value.toFixed(3)}</div>
        </div>
      )}
    </div>
  );
}
