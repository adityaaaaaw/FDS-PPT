import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

export default function D3BarChart({
  data,
  height = 280,
  colors = ['#7c3aed', '#ff5e6c', '#ff8a3d', '#c084fc'],
  horizontal = false,
  light = false,
  valueSuffix = '',
  maxDomain = null,
}) {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 560;
    const margin = horizontal
      ? { top: 18, right: 56, bottom: 32, left: 96 }
      : { top: 20, right: 18, bottom: 44, left: 52 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
    const axisColor = light ? '#523d73' : '#d8c8f2';
    const gridColor = light ? 'rgba(124,58,237,0.12)' : 'rgba(255,255,255,0.12)';
    const maxVal = maxDomain ?? d3.max(data, (d) => d.value) * 1.15;

    if (horizontal) {
      const y = d3.scaleBand().domain(data.map((d) => d.label)).range([0, innerH]).padding(0.28);
      const x = d3.scaleLinear().domain([0, maxVal]).range([0, innerW]);

      g.append('g')
        .call(d3.axisLeft(y).tickSize(0))
        .call((a) => a.select('.domain').remove())
        .selectAll('text')
        .attr('fill', axisColor)
        .attr('font-size', '12px')
        .attr('font-weight', '600');

      g.append('g')
        .attr('transform', `translate(0,${innerH})`)
        .call(d3.axisBottom(x).ticks(5).tickSize(-innerH))
        .call((a) => a.select('.domain').remove())
        .call((a) => a.selectAll('.tick line').attr('stroke', gridColor))
        .selectAll('text')
        .attr('fill', axisColor)
        .attr('font-size', '11px');

      const t = d3.transition().duration(750).ease(d3.easeCubicOut);

      g.selectAll('.bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('y', (d) => y(d.label))
        .attr('x', 0)
        .attr('height', y.bandwidth())
        .attr('rx', 10)
        .attr('fill', (_, i) => colors[i % colors.length])
        .attr('width', 0)
        .on('mousemove', (event, d) => {
          setTooltip({ x: event.clientX + 12, y: event.clientY - 12, ...d });
        })
        .on('mouseleave', () => setTooltip(null))
        .transition(t)
        .attr('width', (d) => Math.max(4, x(d.value)));

      const tLbl = d3.transition().delay(450).duration(350);

      g.selectAll('.val-lbl')
        .data(data)
        .enter()
        .append('text')
        .attr('y', (d) => y(d.label) + y.bandwidth() / 2 + 4)
        .attr('x', (d) => x(d.value) + 8)
        .attr('fill', light ? '#1a0b33' : '#fff')
        .attr('font-size', '11.5px')
        .attr('font-weight', '700')
        .attr('opacity', 0)
        .text((d) => `${d.value.toLocaleString('en-IN')}${valueSuffix}`)
        .transition(tLbl)
        .attr('opacity', 1);
    } else {
      const x = d3.scaleBand().domain(data.map((d) => d.label)).range([0, innerW]).padding(0.24);
      const y = d3.scaleLinear().domain([0, maxVal]).range([innerH, 0]);

      g.append('g')
        .call(d3.axisLeft(y).ticks(5).tickSize(-innerW))
        .call((a) => a.select('.domain').remove())
        .call((a) => a.selectAll('.tick line').attr('stroke', gridColor))
        .selectAll('text')
        .attr('fill', axisColor)
        .attr('font-size', '11px');

      g.append('g')
        .attr('transform', `translate(0,${innerH})`)
        .call(d3.axisBottom(x).tickSize(0))
        .call((a) => a.select('.domain').attr('stroke', gridColor))
        .selectAll('text')
        .attr('fill', axisColor)
        .attr('font-size', '11px')
        .attr('font-weight', '600');

      const tV = d3.transition().duration(700).ease(d3.easeCubicOut);

      g.selectAll('.bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('x', (d) => x(d.label))
        .attr('width', x.bandwidth())
        .attr('rx', 8)
        .attr('fill', (_, i) => colors[i % colors.length])
        .attr('y', innerH)
        .attr('height', 0)
        .on('mousemove', (event, d) => {
          setTooltip({ x: event.clientX + 12, y: event.clientY - 12, ...d });
        })
        .on('mouseleave', () => setTooltip(null))
        .transition(tV)
        .attr('y', (d) => y(d.value))
        .attr('height', (d) => innerH - y(d.value));
    }
  }, [data, height, colors, horizontal, light, valueSuffix, maxDomain]);

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <svg ref={svgRef} viewBox={`0 0 560 ${height}`} width="100%" style={{ display: 'block' }} />
      {tooltip && (
        <div className="d3-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          <strong>{tooltip.label}</strong>
          <div>{tooltip.detail || `${tooltip.value.toLocaleString('en-IN')}${valueSuffix}`}</div>
        </div>
      )}
    </div>
  );
}
