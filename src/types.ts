import { LovelaceCardConfig } from 'custom-card-helpers';

export type BinMode = 'count' | 'size' | 'custom';
export type YAxisMode = 'count' | 'percentage';
export type DataLabelPosition = 'top' | 'middle' | 'bottom';

export interface HistogramSeriesConfig {
  entity: string;
  name?: string;
  color?: string;
  bin_mode: BinMode;
  bin_count?: number;
  bin_size?: number;
  bin_limits?: number[];
  use_statistics?: boolean;
}

export interface HistogramCardConfig extends LovelaceCardConfig {
  type: string;
  title?: string;
  series: HistogramSeriesConfig[];
  y_axis_mode?: YAxisMode;
  time_period_days?: number;
  x_axis_label?: string;
  y_axis_label?: string;
  bar_width?: number;
  gap_width?: number;
  show_data_labels?: boolean;
  data_label_position?: DataLabelPosition;
}

export interface HistogramBin {
  x0: number;
  x1: number;
  label: string;
  count: number;
  percentage: number;
  value: number;
}

export interface SeriesResult {
  config: HistogramSeriesConfig;
  label: string;
  color: string;
  total: number;
  bins: HistogramBin[];
}
