import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { MultiSeriesData } from '../data/types';

interface Props {
  title: string;
  data: MultiSeriesData;
}

export const MultiSeriesChart: React.FC<Props> = ({ title, data }) => {
  const ref = useRef(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 500;
    const height = 300;
    svg.attr('width', width).attr('height', height);

    const colors = ['blue', 'green', 'red'];

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d[0]) as [number, number])
      .range([40, width - 20]);

    const allYValues = data.flatMap((d) => d[1]);
    const y = d3
      .scaleLinear()
      .domain([0, d3.max(allYValues.filter((y) => y !== null))!])
      .range([height - 20, 20]);

    colors.forEach((color, index) => {
      const series = data.map(([XVal, yArr]) => [XVal, yArr[index]]) as [number, number | null][];
      const filtered = series.filter(([x, y]) => x !== null && y !== null) as [number, number][];

      const line = d3
        .line<[number, number]>()
        .x((d) => x(d[0]))
        .y((d) => y(d[1]))
        .defined((d) => d[1] !== null);

      svg
        .append('path')
        .datum(filtered)
        .attr('fill', 'none')
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .attr('d', line);
    });
  }, [data]);

  return (
    <div>
      <h3>{title}</h3>
      <svg ref={ref}></svg>
    </div>
  );
};
