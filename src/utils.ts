import { HomeAssistant } from 'custom-card-helpers';
import { HistogramBin, HistogramSeriesConfig, SeriesResult, YAxisMode } from './types';
import { DEFAULT_COLORS } from './const';

/**
 * Fetches numeric historical values for a sensor entity.
 * Data retrieval follows patterns from RomRider/apexcharts-card:
 *  - Primary: REST `history/period/<start>` with minimal_response & no_attributes
 *  - Optional/Fallback: WebSocket `recorder/statistics_during_period`
 */
export async function fetchEntityValues(
  hass: HomeAssistant,
  entityId: string,
  days: number,
  useStatistics = false
): Promise<number[]> {
  const endTime = new Date();
  const startTime = new Date(endTime.getTime() - days * 24 * 60 * 60 * 1000);

  if (useStatistics) {
    try {
      const wsRes: any = await hass.callWS({
        type: 'recorder/statistics_during_period',
        start_time: startTime.toISOString(),
        end_time: endTime.toISOString(),
        statistic_ids: [entityId],
        period: days > 14 ? 'day' : 'hour',
        types: ['mean', 'state'],
      });
      const stats = wsRes?.[entityId] || [];
      return stats
        .map((pt: any) => (pt.mean !== undefined && pt.mean !== null ? Number(pt.mean) : Number(pt.state)))
        .filter((v: number) => Number.isFinite(v));
    } catch {
      // Fallback to history/period API below
    }
  }

  const encodedEntity = encodeURIComponent(entityId);
  const startIso = encodeURIComponent(startTime.toISOString());
  const endIso = encodeURIComponent(endTime.toISOString());
  const path = `history/period/${startIso}?filter_entity_id=${encodedEntity}&end_time=${endIso}&minimal_response&no_attributes`;

  const response: any[][] = await hass.callApi('GET', path);
  if (!Array.isArray(response) || response.length === 0 || !Array.isArray(response[0])) {
    return [];
  }

  return response[0]
    .map((entry: any) => parseFloat(entry.state))
    .filter((v: number) => Number.isFinite(v));
}

function formatNum(val: number): string {
  return Number.isInteger(val) ? val.toString() : val.toFixed(1);
}

/**
 * Casts raw numeric sensor values into histogram bins according to series config.
 */
export function buildHistogramBins(
  values: number[],
  seriesConfig: HistogramSeriesConfig,
  yAxisMode: YAxisMode
): HistogramBin[] {
  if (!values.length) return [];

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  let edges: number[] = [];

  if (seriesConfig.bin_mode === 'custom' && Array.isArray(seriesConfig.bin_limits) && seriesConfig.bin_limits.length >= 2) {
    edges = [...seriesConfig.bin_limits].map(Number).filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
  } else if (seriesConfig.bin_mode === 'size' && seriesConfig.bin_size && seriesConfig.bin_size > 0) {
    const size = seriesConfig.bin_size;
    const start = Math.floor(minVal / size) * size;
    const end = Math.ceil(maxVal / size) * size;
    if (start === end) {
      edges = [start, start + size];
    } else {
      for (let v = start; v < end + size * 0.001; v += size) {
        edges.push(Number(v.toFixed(6)));
      }
    }
  } else {
    const count = Math.max(1, Math.round(seriesConfig.bin_count || 10));
    if (minVal === maxVal) {
      edges = [minVal - 0.5, minVal + 0.5];
    } else {
      const step = (maxVal - minVal) / count;
      for (let i = 0; i <= count; i++) {
        edges.push(minVal + i * step);
      }
    }
  }

  if (edges.length < 2) return [];

  const counts = new Array(edges.length - 1).fill(0);
  for (const v of values) {
    for (let i = 0; i < edges.length - 1; i++) {
      const isLast = i === edges.length - 2;
      if (v >= edges[i] && (isLast ? v <= edges[i + 1] : v < edges[i + 1])) {
        counts[i] += 1;
        break;
      }
    }
  }

  const total = values.length;
  return counts.map((count, i) => {
    const x0 = edges[i];
    const x1 = edges[i + 1];
    const percentage = total > 0 ? (count / total) * 100 : 0;
    return {
      x0,
      x1,
      label: `${formatNum(x0)}–${formatNum(x1)}`,
      count,
      percentage,
      value: yAxisMode === 'percentage' ? percentage : count,
    };
  });
}

export async function loadAllSeries(
  hass: HomeAssistant,
  seriesList: HistogramSeriesConfig[],
  days: number,
  yAxisMode: YAxisMode
): Promise<SeriesResult[]> {
  const results: SeriesResult[] = [];
  for (let i = 0; i < seriesList.length; i++) {
    const cfg = seriesList[i];
    if (!cfg.entity) continue;
    const stateObj = hass.states[cfg.entity];
    const friendlyName = cfg.name || stateObj?.attributes?.friendly_name || cfg.entity;
    const color = cfg.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length];
    const values = await fetchEntityValues(hass, cfg.entity, days, cfg.use_statistics);
    const bins = buildHistogramBins(values, cfg, yAxisMode);
    results.push({
      config: cfg,
      label: friendlyName,
      color,
      total: values.length,
      bins,
    });
  }
  return results;
}
