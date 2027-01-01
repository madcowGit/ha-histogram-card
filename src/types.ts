import { LovelaceCardConfig } from 'custom-card-helpers';

export interface HistorySeriesConfig {
  entity: string;
  name?: string;
  color?: string;
}

export interface HistoryCardConfig extends LovelaceCardConfig {
  type: string;
  title?: string;
  series: HistorySeriesConfig[];
  period_days?: number;
  x_axis_label?: string;
  y_axis_label?: string;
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

export interface HistoryStreamMessage {
  states: Record<string, HistoryState[]>;
  start_time?: number;
}

export interface HistoryPoint {
  timestamp: number;
  value: number;
}

export interface HistoryChartSeries {
  entity: string;
  label: string;
  color: string;
  points: HistoryPoint[];
}
