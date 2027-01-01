import { LovelaceCardConfig } from 'custom-card-helpers';

export type BinMode = 'count' | 'size' | 'custom';

export interface HistogramSeriesConfig {
  entity: string;
  name?: string;
  color?: string;
  bin_mode?: BinMode;
  bin_count?: number;
  bin_size?: number;
  bin_limits?: number[];
}

export interface HistogramCardConfig extends LovelaceCardConfig {
  type: string;
  title?: string;
  series: HistogramSeriesConfig[];
  period_days?: number;
  y_axis?: 'count' | 'percentage';
  x_axis_label?: string;
  y_axis_label?: string;
  bar_width?: number;
  gap_width?: number;
  show_data_labels?: boolean;
  label_position?: 'top' | 'middle' | 'bottom';
}

export interface HistoryState {
  state?: string | number;
  s?: string | number;
  entity_id?: string;
  last_changed?: string | number;
  lc?: string | number;
  last_updated?: string | number;
  lu?: string | number;
}

export interface HistogramBin {
  start: number;
  end: number;
  count: number;
  value: number;
  label: string;
}

export interface ChartSeries {
  label: string;
  color: string;
  bins: HistogramBin[];
}
