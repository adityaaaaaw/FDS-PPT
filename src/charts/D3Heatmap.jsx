import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

export default function D3Heatmap({ features, values }) {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 560;
    const height = 400;
    const margin = { top: 20, right: 20, bottom: 86, left: 108 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand().domain(features).range([0, innerW]).padding(0.06);
    const y = d3.scaleBand().domain(features).range([0, innerH]).padding(0.06);
    const color = d3.scaleLinear().domain([-1, 0, 1]).range(['#7c3aed', '#f4ebff', '#ff5e6c']);

    const cells = [];
    features.forEach((rowF, ri) => {
      features.forEach((colF, ci) => {
        cells.push({ row: rowF, col: colF, val: values[ri][ci] });
      });
    });

    g.selectAll('rect')
      .data(cells)
      .enter()
      .append('rect')
      .attr('x', (d) => x(d.col))
      .attr('y', (d) => y(d.row))
      .attr('width', x.bandwidth())
      .attr('height', y.bandwidth())
      .attr('rx', 6)
      .attr('fill', (d) => color(d.val))
      .style('cursor', 'pointer')
      .on('mousemove', (event, d) => {
        setTooltip({ x: event.clientX + 12, y: event.clientY - 12, ...d });
      })
      .on('mouseleave', () => setTooltip(null));

    g.selectAll('.cell-txt')
      .data(cells)
      .enter()
      .append('text')
      .attr('x', (d) => x(d.col) + x.bandwidth() / 2)
      .attr('y', (d) => y(d.row) + y.bandwidth() / 2 + 4)
      .attr('text-anchor', 'middle')
      .attr('font-size', '9.5px')
      .attr('font-weight', '700')
      .attr('fill', (d) => (Math.abs(d.val) > 0.45 ? '#fff' : '#1a0b33'))
      .style('pointer-events', 'none')
      .text((d) => d.val.toFixed(2));

    g.append('g')
      .call(d3.axisLeft(y).tickSize(0))
      .call((a) => a.select('.domain').remove())
      .selectAll('text')
      .attr('fill', '#e9d5ff')
      .attr('font-size', '10.5px')
      .attr('font-weight', '600');

    g.append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(x).tickSize(0))
      .call((a) => a.select('.domain').remove())
      .selectAll('text')
      .attr('fill', '#e9d5ff')
      .attr('font-size', '10px')
      .attr('font-weight', '600')
      .attr('transform', 'rotate(-36)')
      .style('text-anchor', 'end');
  }, [features, values]);

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <svg ref={svgRef} viewBox="0 0 560 400" width="100%" style={{ display: 'block' }} />
      {tooltip && (
        <div className="d3-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <strong>{tooltip.row} × {tooltip.col}</strong>
          <div>
            r = {tooltip.val.toFixed(3)} •{' '}
            {Math.abs(tooltip.val) >= 0.6
              ? 'Strong'
              : Math.abs(tooltip.val) >= 0.3
              ? 'Moderate'
              : 'Weak'}{' '}
            {tooltip.val >= 0 ? 'positive' : 'negative'}
          </div>
        </div>
      )}
    </div>
  );
}
