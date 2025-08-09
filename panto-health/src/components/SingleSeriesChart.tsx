import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { SingleSeriesData } from '../data/types';

interface Props {
  title: string;
  data: SingleSeriesData;
}

export const SingleSeriesChart: React.FC<Props> = ({ title, data }) => {
  const ref = useRef(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 500;
    const height = 300;
    svg.attr('width', width).attr('height', height);

    const filteredData = data.filter(([x, y]) => y !== null && x !== null) as [number, number][];
    const x = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, (d) => d[0]) as [number, number])
      .range([40, width - 20]);
    const y = d3
      .scaleLinear()
      .domain([0, d3.max(filteredData, (d) => d[1])!])
      .range([height - 20, 20]);

    const line = d3
      .line<[number, number]>()
      .x((d) => x(d[0]))
      .y((d) => y(d[1]))
      .defined((d) => d[1] !== null && d[0] !== null);

    svg
      .append('path')
      .datum(filteredData)
      .attr('fill', 'none')
      .attr('stroke', 'steelblue')
      .attr('stroke-width', 2)
      .attr('d', line);
  }, [data]);

  return (
    <div>
      <h3>{title}</h3>
      <svg ref={ref}></svg>
    </div>
  );
};
