import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const LANG_COLORS = {
  Tamil: '#c084fc',
  Hindi: '#ff5e6c',
  Telugu: '#ff8a3d',
  Malayalam: '#34d399',
};

export default function D3ScatterPlot({ data }) {
  const ref = useRef(null);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 560;
    const height = 295;
    const margin = { top: 28, right: 20, bottom: 42, left: 52 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    const x = d3.scaleLinear().domain([0, 1]).range([0, innerW]);
    const y = d3.scaleLinear().domain([0, 90]).range([innerH, 0]);

    // Legend
    const leg = svg.append('g').attr('transform', `translate(${margin.left}, 12)`);
    Object.entries(LANG_COLORS).forEach(([lang, col], i) => {
      const lg = leg.append('g').attr('transform', `translate(${i * 98}, 0)`);
      lg.append('circle').attr('cx', 5).attr('cy', -3).attr('r', 4.5).attr('fill', col);
      lg.append('text').attr('x', 14).attr('y', 1).attr('fill', '#e9d5ff').attr('font-size', '10.5px').attr('font-weight', '600').text(lang);
    });

    g.append('g')
      .call(d3.axisLeft(y).ticks(5).tickSize(-innerW))
      .call((a) => a.select('.domain').remove())
      .call((a) => a.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.1)'))
      .selectAll('text')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '10.5px');

    g.append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x).ticks(5).tickSize(-innerH).tickPadding(8))
      .call((a) => a.select('.domain').attr('stroke', 'rgba(255,255,255,0.18)'))
      .call((a) => a.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.08)'))
      .selectAll('text')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '10.5px');

    svg.append('text')
      .attr('x', margin.left + innerW / 2)
      .attr('y', height - 6)
      .attr('text-anchor', 'middle')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '11px')
      .text('Energy (0.0 – 1.0)');

    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -(margin.top + innerH / 2))
      .attr('y', 14)
      .attr('text-anchor', 'middle')
      .attr('fill', '#d8c8f2')
      .attr('font-size', '11px')
      .text('Spotify Popularity');

    g.selectAll('circle.pt')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'pt')
      .attr('cx', (d) => x(d.energy))
      .attr('cy', (d) => y(d.popularity))
      .attr('r', 3.4)
      .attr('fill', (d) => LANG_COLORS[d.language] || '#c084fc')
      .attr('fill-opacity', 0.55)
      .style('cursor', 'pointer')
      .on('mousemove', (event, d) => {
        setTip({ x: event.clientX + 12, y: event.clientY - 12, ...d });
      })
      .on('mouseleave', () => setTip(null));
  }, [data]);

  return (
    <div style={{ position: 'relative' }}>
      <svg ref={ref} viewBox="0 0 560 295" width="100%" style={{ display: 'block' }} />
      {tip && (
        <div className="d3-tooltip" style={{ left: tip.x, top: tip.y }}>
          <strong>{tip.track_name.slice(0, 34)}</strong>
          <div>{tip.language} • Energy {tip.energy} • Pop {tip.popularity}</div>
        </div>
      )}
    </div>
  );
}
