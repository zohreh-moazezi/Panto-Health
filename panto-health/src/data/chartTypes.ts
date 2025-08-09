import type { ChartData, ChartType } from './types';

export function detectChartType(data: ChartData): ChartType {
  const first = data.data[0];
  const value = first?.[1];
  if (Array.isArray(value)) return 'multi';
  return 'single';
}
