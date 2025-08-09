export type SingleSeriesData = [number | null, number | null][];
export type MultiSeriesData = [number, (number | null)[]][];
export type ChartType = 'single' | 'multi';

export interface ChartData {
  title: string;
  data: SingleSeriesData | MultiSeriesData;
}
