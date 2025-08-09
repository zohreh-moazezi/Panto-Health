import type { ChartData } from '../data/types';
import { detectChartType } from '../data/chartTypes';
import { SingleSeriesChart } from './SingleSeriesChart';
import { MultiSeriesChart } from './MultiSeriesChart';

interface Props {
  chart: ChartData;
}
export const ChartWrapper: React.FC<Props> = ({ chart }) => {
  const type = detectChartType(chart);
  if (type === 'single') {
    return <SingleSeriesChart title={chart.title} data={chart.data as any} />;
  }
  return <MultiSeriesChart title={chart.title} data={chart.data as any} />;
};
