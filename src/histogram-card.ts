import { LitElement, css, html, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { ChartSeries, HistogramBin, HistogramCardConfig, HistogramSeriesConfig, HistoryState } from './types';

const DEFAULT_COLORS = ['#03a9f4', '#ff9800', '#4caf50', '#e91e63', '#9c27b0', '#00bcd4'];
const SVG_WIDTH = 800;
const SVG_HEIGHT = 360;
const PLOT = { left: 64, right: 20, top: 24, bottom: 56 };

@customElement('histogram-card')
export class HistogramCard extends LitElement {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./editor');
    return document.createElement('histogram-card-editor');
  }

  public static getStubConfig(): Record<string, unknown> {
    return { type: 'custom:histogram-card', series: [{ entity: '' }] };
  }

  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config?: HistogramCardConfig;
  @state() private samples: Record<string, number[]> = {};
  @state() private loading = false;
  @state() private historyError = '';
  @state() private historyDiagnostic = '';
  @state() private historyData = '';
  @state() private historyStatus = 'Waiting for card setup.';

  private refreshTimer?: number;
  private requestId = 0;
  private historyKey = '';

  public setConfig(config: HistogramCardConfig): void {
    if (!config) throw new Error('Invalid histogram card configuration.');
    this.config = {
      ...config,
      series: config.series ?? [],
      period_days: config.period_days ?? 10,
      y_axis: config.y_axis ?? 'count',
      bar_width: config.bar_width ?? 100,
      gap_width: config.gap_width ?? 2,
      show_data_labels: config.show_data_labels ?? false,
      label_position: config.label_position ?? 'top',
    };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this.startRefreshTimer();
    if (this.hass && this.config) this.loadHistory();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('config') || changed.has('hass')) {
      this.loadHistory();
      this.startRefreshTimer();
    }
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.refreshTimer !== undefined) window.clearInterval(this.refreshTimer);
    this.refreshTimer = undefined;
    this.requestId += 1;
    this.historyKey = '';
  }

  private startRefreshTimer(): void {
    if (this.refreshTimer !== undefined) return;
    this.refreshTimer = window.setInterval(() => this.loadHistory(true), 5 * 60 * 1000);
  }

  private async loadHistory(force = false): Promise<void> {
    if (!this.hass || !this.config) return;
    const entities = [...new Set(this.config.series.map((series) => series.entity).filter(Boolean))];
    const key = `${entities.join(',')}|${this.config.period_days ?? 10}`;
    if (!force && key === this.historyKey) {
      if (!this.historyData && !this.loading) {
        this.historyStatus = 'Request skipped: history configuration unchanged.';
      }
      return;
    }
    this.historyKey = key;
    const requestId = ++this.requestId;
    if (entities.length === 0) {
      this.samples = {};
      this.loading = false;
      this.historyError = '';
      this.historyDiagnostic = '';
      this.historyData = '';
      this.historyStatus = 'No entities configured.';
      return;
    }

    const end = new Date();
    const start = new Date(end.getTime() - Math.max(0.01, this.config.period_days ?? 10) * 86400000);
    this.loading = true;
    this.historyError = '';
    this.historyDiagnostic = '';
    this.historyData = '';
    this.historyStatus = 'Requesting history over WebSocket.';
    try {
      const history = await this.hass.callWS<HistoryState[][] | HistoryState[] | Record<string, HistoryState[]>>({
        type: 'history/history_during_period',
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: entities,
        include_start_time_state: true,
        minimal_response: true,
        no_attributes: true,
      });
      if (requestId !== this.requestId) return;
      this.historyData = JSON.stringify(history, null, 2);
      this.historyStatus = `WebSocket response received (${
        Array.isArray(history) ? history.length : Object.keys(history).length
      } groups).`;
      const values: Record<string, number[]> = {};
      const diagnostics: string[] = [];
      const historyByEntity: Record<string, HistoryState[]> = {};
      if (Array.isArray(history)) {
        const records = history.flatMap((entry) => (Array.isArray(entry) ? entry : [entry]));
        records.forEach((entry) => {
          const entity = entry.entity_id ?? (entities.length === 1 ? entities[0] : undefined);
          if (entity) (historyByEntity[entity] ??= []).push(entry);
        });
      } else {
        entities.forEach((entity) => {
          historyByEntity[entity] = history[entity] ?? [];
        });
      }
      entities.forEach((entity) => {
        const entityHistory = historyByEntity[entity] ?? [];
        values[entity] = entityHistory
          .map((entry) => this.parseNumericState(entry.s ?? entry.state))
          .filter(Number.isFinite);
        const firstEntry = entityHistory[0];
        const fields =
          firstEntry && typeof firstEntry === 'object' && !Array.isArray(firstEntry)
            ? Object.keys(firstEntry).slice(0, 8).join(', ')
            : '';
        diagnostics.push(
          `${entity}: ${entityHistory.length} records, ${values[entity].length} numeric; ${fields || `response groups: ${history.length}`}`,
        );
      });
      this.samples = values;
      this.historyDiagnostic = diagnostics.join(' | ');
    } catch (error) {
      if (requestId !== this.requestId) return;
      this.historyError = error instanceof Error ? error.message : 'Unable to load entity history.';
      this.historyStatus = `Request failed: ${this.historyError}`;
    } finally {
      if (requestId === this.requestId) this.loading = false;
    }
  }

  protected render(): TemplateResult {
    if (!this.config) return html``;
    if (!this.hass) return html`<ha-card><div class="message">Waiting for Home Assistant…</div></ha-card>`;
    const configuredSeries = this.config.series.filter((series) => series.entity);
    if (configuredSeries.length === 0) {
      return html`<ha-card><div class="message">Select at least one sensor in the card editor.</div></ha-card>`;
    }
    const missingEntity = configuredSeries.find((series) => !this.hass.states[series.entity]);
    if (missingEntity) {
      return html`<ha-card><div class="message error">Entity not found: ${missingEntity.entity}</div></ha-card>`;
    }
    if (this.historyError) {
      return html`<ha-card><div class="message error">Could not load history: ${this.historyError}</div></ha-card>`;
    }

    const chart = this.buildChart(configuredSeries);
    const title = this.config.title || 'Histogram';
    const entityNames = configuredSeries.map(
      (series) => series.name || this.hass.states[series.entity]?.attributes.friendly_name || series.entity,
    );
    const xLabel = this.config.x_axis_label || entityNames.join(', ');
    const yLabel = this.config.y_axis_label || (this.config.y_axis === 'percentage' ? 'Percentage' : 'Count');
    const maxValue = Math.max(1, ...chart.series.flatMap((series) => series.bins.map((bin) => bin.value)));
    const plotWidth = SVG_WIDTH - PLOT.left - PLOT.right;
    const plotHeight = SVG_HEIGHT - PLOT.top - PLOT.bottom;
    const domainMin = chart.min;
    const domainSpan = chart.max - chart.min || 1;
    const historyData =
      this.historyData || (this.loading ? 'Waiting for history response…' : 'No history response captured.');
    const valueToY = (value: number): number => PLOT.top + plotHeight * (1 - value / maxValue);
    const xToCoord = (value: number): number => PLOT.left + ((value - domainMin) / domainSpan) * plotWidth;
    const barWidthPercent = Math.min(100, Math.max(1, this.config.bar_width ?? 100)) / 100;
    const gapWidth = Math.max(0, Math.min(40, this.config.gap_width ?? 2));
    const labelPosition = this.config.label_position ?? 'top';

    return html`
      <ha-card .header=${title}>
        <div class="chart-wrap">
          ${this.loading ? html`<div class="loading">Updating history…</div>` : ''}
          ${chart.hasData
            ? html`
                <svg viewBox="0 0 ${SVG_WIDTH} ${SVG_HEIGHT}" role="img" aria-label="${title}: ${xLabel}">
                  ${[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
                    const value = maxValue * fraction;
                    const y = valueToY(value);
                    return html`
                      <line class="grid" x1=${PLOT.left} x2=${SVG_WIDTH - PLOT.right} y1=${y} y2=${y}></line>
                      <text class="tick" x=${PLOT.left - 8} y=${y + 4} text-anchor="end">
                        ${this.formatNumber(value)}
                      </text>
                    `;
                  })}
                  ${chart.series.map((series) =>
                    series.bins.map((bin) => {
                      const fullWidth = Math.max(1, xToCoord(bin.end) - xToCoord(bin.start));
                      const width = Math.max(1, fullWidth * barWidthPercent - gapWidth);
                      const x = xToCoord(bin.start) + (fullWidth - width) / 2;
                      const height = Math.max(0, PLOT.top + plotHeight - valueToY(bin.value));
                      const y = PLOT.top + plotHeight - height;
                      const labelY =
                        labelPosition === 'top'
                          ? Math.max(PLOT.top + 10, y - 4)
                          : labelPosition === 'middle'
                            ? y + height / 2 + 4
                            : y + height - 4;
                      return html`
                        <rect class="bar" x=${x} y=${y} width=${width} height=${height} fill=${series.color}>
                          <title>${series.label}: ${bin.label}, ${this.formatNumber(bin.value)}</title>
                        </rect>
                        ${this.config?.show_data_labels && bin.count > 0
                          ? html`
                              <text
                                class="data-label ${labelPosition}"
                                x=${x + width / 2}
                                y=${labelY}
                                text-anchor="middle"
                              >
                                ${this.formatNumber(bin.value)}
                              </text>
                            `
                          : ''}
                      `;
                    }),
                  )}
                  <line
                    class="axis"
                    x1=${PLOT.left}
                    x2=${SVG_WIDTH - PLOT.right}
                    y1=${PLOT.top + plotHeight}
                    y2=${PLOT.top + plotHeight}
                  ></line>
                  ${chart.ticks.map(
                    (tick) => html`
                      <text
                        class="tick x-tick"
                        x=${xToCoord(tick)}
                        y=${SVG_HEIGHT - PLOT.bottom + 18}
                        text-anchor="middle"
                      >
                        ${this.formatNumber(tick)}
                      </text>
                    `,
                  )}
                  <text class="axis-label" x=${PLOT.left + plotWidth / 2} y=${SVG_HEIGHT - 8} text-anchor="middle">
                    ${xLabel}
                  </text>
                  <text
                    class="axis-label"
                    x="16"
                    y=${PLOT.top + plotHeight / 2}
                    text-anchor="middle"
                    transform="rotate(-90 16 ${PLOT.top + plotHeight / 2})"
                  >
                    ${yLabel}${this.config.y_axis === 'percentage' ? ' (%)' : ''}
                  </text>
                </svg>
                ${chart.series.length > 1
                  ? html`
                      <div class="legend">
                        ${chart.series.map(
                          (series) => html`
                            <span class="legend-item">
                              <span class="swatch" style="background:${series.color}"></span>${series.label}
                            </span>
                          `,
                        )}
                      </div>
                    `
                  : ''}
              `
            : html`
                <div class="message">
                  ${Object.values(this.samples).some((values) => values.length > 0)
                    ? 'No history values fall within the configured bin limits.'
                    : 'No numeric history found for this time period.'}
                </div>
                <div class="message">${this.historyDiagnostic}</div>
              `}
          <div class="message">Raw history response (debug)</div>
          <div class="message">${this.historyStatus}</div>
          <pre class="history-data">${historyData}</pre>
          <div class="period">Last ${this.formatNumber(this.config.period_days ?? 10)} days</div>
        </div>
      </ha-card>
    `;
  }

  private buildChart(seriesConfigs: HistogramSeriesConfig[]): {
    series: ChartSeries[];
    min: number;
    max: number;
    ticks: number[];
    hasData: boolean;
  } {
    const series = seriesConfigs.map((config, index) => {
      const values = this.samples[config.entity] ?? [];
      const limits = this.getBinLimits(values, config);
      const counts = limits.slice(0, -1).map((low, binIndex) => {
        const high = limits[binIndex + 1];
        return values.filter((value) =>
          binIndex === limits.length - 2 ? value >= low && value <= high : value >= low && value < high,
        ).length;
      });
      const total = counts.reduce((sum, count) => sum + count, 0);
      const bins: HistogramBin[] = counts.map((count, binIndex) => ({
        start: limits[binIndex],
        end: limits[binIndex + 1],
        count,
        value: this.config?.y_axis === 'percentage' && total > 0 ? (count / total) * 100 : count,
        label: `${this.formatNumber(limits[binIndex])}–${this.formatNumber(limits[binIndex + 1])}`,
      }));
      return {
        label: config.name || this.hass.states[config.entity]?.attributes.friendly_name || config.entity,
        color: config.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
        bins,
      };
    });

    const allLimits = series.flatMap((entry) => entry.bins.flatMap((bin) => [bin.start, bin.end]));
    const { min, max } = allLimits.reduce(
      (extent, value) => ({ min: Math.min(extent.min, value), max: Math.max(extent.max, value) }),
      { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
    );
    const domainMin = Number.isFinite(min) ? min : 0;
    const domainMax = Number.isFinite(max) ? max : 1;
    const ticks = Array.from({ length: 5 }, (_, index) => domainMin + ((domainMax - domainMin) * index) / 4);
    return {
      series,
      min: domainMin,
      max: domainMax,
      ticks,
      hasData: series.some((entry) => entry.bins.some((bin) => bin.count > 0)),
    };
  }

  private getBinLimits(values: number[], config: HistogramSeriesConfig): number[] {
    const mode = config.bin_mode ?? 'count';
    if (mode === 'custom') {
      const limits = config.bin_limits ?? [];
      if (
        limits.length >= 2 &&
        limits.every(Number.isFinite) &&
        limits.every((value, i) => i === 0 || value > limits[i - 1])
      ) {
        return limits;
      }
    }

    if (values.length === 0) return [0, 1];
    const { min, max } = values.reduce(
      (extent, value) => ({ min: Math.min(extent.min, value), max: Math.max(extent.max, value) }),
      { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
    );
    if (mode === 'size' && Number.isFinite(config.bin_size) && (config.bin_size ?? 0) > 0) {
      const size = config.bin_size!;
      const first = Math.floor(min / size) * size;
      const count = Math.min(100, Math.max(1, Math.ceil((max - first) / size)));
      return Array.from({ length: count + 1 }, (_, index) => first + index * size);
    }

    const count = Math.min(100, Math.max(1, Math.floor(config.bin_count ?? 10)));
    const spread = max - min || Math.abs(min) * 0.1 || 1;
    const low = max === min ? min - spread / 2 : min;
    const high = max === min ? max + spread / 2 : max;
    return Array.from({ length: count + 1 }, (_, index) => low + ((high - low) * index) / count);
  }

  private formatNumber(value: number): string {
    return Number(value.toPrecision(4)).toLocaleString('en-GB');
  }

  private parseNumericState(raw: string | number | undefined): number {
    if (typeof raw === 'number') return raw;
    if (typeof raw !== 'string') return Number.NaN;

    const trimmed = raw.trim();
    if (trimmed === '') return Number.NaN;

    const dotIndex = trimmed.lastIndexOf('.');
    const commaIndex = trimmed.lastIndexOf(',');
    let normalized = trimmed;

    if (dotIndex >= 0 && commaIndex >= 0) {
      normalized = commaIndex > dotIndex ? trimmed.replace(/\./g, '').replace(',', '.') : trimmed.replace(/,/g, '');
    } else if (commaIndex >= 0) {
      normalized = trimmed.replace(',', '.');
    }

    return Number(normalized);
  }

  static styles = css`
    :host {
      display: block;
    }
    .chart-wrap {
      position: relative;
      padding: 12px 12px 8px;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .grid {
      stroke: var(--divider-color, #888);
      stroke-opacity: 0.35;
      stroke-dasharray: 3 4;
    }
    .axis {
      stroke: var(--primary-text-color);
      stroke-opacity: 0.65;
    }
    .tick {
      fill: var(--secondary-text-color);
      font: 11px sans-serif;
    }
    .axis-label {
      fill: var(--primary-text-color);
      font: 12px sans-serif;
    }
    .bar {
      fill-opacity: 0.72;
      stroke: var(--card-background-color, white);
      stroke-width: 0.5;
    }
    .data-label {
      fill: var(--primary-text-color);
      font: 10px sans-serif;
      paint-order: stroke;
      stroke: var(--card-background-color);
      stroke-width: 2px;
      stroke-linejoin: round;
    }
    .data-label.middle,
    .data-label.bottom {
      fill: var(--text-primary-color, white);
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 16px;
      padding: 4px 8px 10px;
      font-size: 12px;
    }
    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      display: inline-block;
      width: 12px;
      height: 12px;
      border-radius: 2px;
    }
    .period {
      color: var(--secondary-text-color);
      font-size: 11px;
      text-align: right;
      padding: 0 8px 4px;
    }
    .history-data {
      max-height: 320px;
      overflow: auto;
      margin: 8px;
      padding: 8px;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      font-size: 10px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .message {
      color: var(--secondary-text-color);
      padding: 24px 16px;
      text-align: center;
    }
    .error {
      color: var(--error-color, #db4437);
    }
    .loading {
      position: absolute;
      right: 16px;
      top: 6px;
      color: var(--secondary-text-color);
      font-size: 11px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'histogram-card': HistogramCard;
  }
}

interface WindowWithCustomCards extends Window {
  customCards: Array<{ type: string; name: string; description: string }>;
}

const customWindow = window as unknown as WindowWithCustomCards;
customWindow.customCards = customWindow.customCards || [];
customWindow.customCards.push({
  type: 'histogram-card',
  name: 'Histogram Card',
  description: 'Plot sensor history as one or more configurable histograms.',
});
