import { LitElement, css, html, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { HistoryCardConfig, HistoryChartSeries, HistoryPoint, HistoryResponse, HistoryState } from './types';

const COLORS = ['#03a9f4', '#ff9800', '#4caf50', '#e91e63', '#9c27b0', '#00bcd4'];
const SVG_WIDTH = 800;
const SVG_HEIGHT = 360;
const PLOT = { left: 64, right: 20, top: 24, bottom: 58 };
const REQUEST_TIMEOUT_MS = 30_000;

interface HistoryRange {
  start: number;
  end: number;
}

@customElement('histogram-card')
export class HistogramCard extends LitElement {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./editor');
    return document.createElement('histogram-card-editor') as LovelaceCardEditor;
  }

  public static getStubConfig(): Record<string, unknown> {
    return { type: 'custom:histogram-card', series: [{ entity: '' }] };
  }

  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config?: HistoryCardConfig;
  @state() private samples: Record<string, HistoryPoint[]> = {};
  @state() private historyRange?: HistoryRange;
  @state() private loading = false;
  @state() private historyError = '';

  private refreshTimer?: number;
  private requestId = 0;
  private historyKey = '';

  public setConfig(config: HistoryCardConfig): void {
    if (!config) throw new Error('Invalid time-history card configuration.');
    this.config = {
      ...config,
      series: config.series ?? [],
      period_days: config.period_days ?? 1,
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
    const periodDays = Math.max(0.01, this.config.period_days ?? 1);
    const key = `${entities.join(',')}|${periodDays}`;
    if (!force && key === this.historyKey) return;
    this.historyKey = key;

    if (entities.length === 0) {
      this.samples = {};
      this.historyError = '';
      this.loading = false;
      return;
    }

    const end = new Date();
    const start = new Date(end.getTime() - periodDays * 86400000);
    const request = {
      type: 'history/history_during_period',
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: entities,
      include_start_time_state: true,
      minimal_response: true,
      no_attributes: true,
    };
    const requestId = ++this.requestId;
    let stage = 'prepare request';
    let retrievedData: unknown;
    let timeoutId: number | undefined;

    this.historyRange = { start: start.getTime(), end: end.getTime() };
    this.samples = {};
    this.loading = true;
    this.historyError = '';

    try {
      stage = 'request history over WebSocket';
      const timeout = new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(
          () => reject(new Error(`WebSocket history request timed out after ${REQUEST_TIMEOUT_MS / 1000} seconds.`)),
          REQUEST_TIMEOUT_MS,
        );
      });
      const history = await Promise.race([this.hass.callWS<HistoryResponse>(request), timeout]);
      if (requestId !== this.requestId) return;
      retrievedData = history;

      stage = 'normalize history response';
      const samples = this.normalizeHistory(history, entities, start.getTime(), end.getTime());
      this.samples = samples;

      const pointCount = Object.values(samples).reduce((total, points) => total + points.length, 0);
      if (pointCount === 0) {
        stage = 'validate normalized history';
        console.warn('[histogram-card] History response contained no timestamped numeric points.', {
          stage,
          request,
          retrievedData,
        });
      }
    } catch (error) {
      if (requestId !== this.requestId) return;
      const message = this.errorMessage(error);
      this.historyError = `${stage}: ${message}`;
      console.error('[histogram-card] Time-history pipeline failed.', {
        stage,
        request,
        retrievedData,
        error,
      });
    } finally {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (requestId === this.requestId) this.loading = false;
    }
  }

  private normalizeHistory(
    history: HistoryResponse,
    entities: string[],
    startTime: number,
    endTime: number,
  ): Record<string, HistoryPoint[]> {
    const statesByEntity: Record<string, HistoryState[]> = {};
    const addStates = (entity: string, states: HistoryState[]): void => {
      statesByEntity[entity] = states;
    };

    if (!Array.isArray(history)) {
      entities.forEach((entity) => addStates(entity, history[entity] ?? []));
    } else if (history.length > 0 && Array.isArray(history[0])) {
      (history as HistoryState[][]).forEach((states, index) => {
        const entity = states.find((entry) => entry.entity_id)?.entity_id ?? entities[index];
        if (entity) addStates(entity, states);
      });
    } else {
      (history as HistoryState[]).forEach((entry) => {
        const entity = entry.entity_id ?? (entities.length === 1 ? entities[0] : undefined);
        if (entity) (statesByEntity[entity] ??= []).push(entry);
      });
    }

    return Object.fromEntries(
      entities.map((entity) => {
        const points = (statesByEntity[entity] ?? [])
          .map((entry) => {
            const value = this.parseNumericState(entry.s ?? entry.state);
            const timestamp = this.parseTimestamp(entry.lu ?? entry.last_updated ?? entry.lc ?? entry.last_changed);
            if (!Number.isFinite(value) || timestamp === undefined || timestamp > endTime) return undefined;
            return { timestamp: Math.max(startTime, timestamp), value };
          })
          .filter((point): point is HistoryPoint => point !== undefined)
          .sort((a, b) => a.timestamp - b.timestamp);
        return [entity, points];
      }),
    );
  }

  private parseNumericState(raw: string | number | undefined): number {
    if (typeof raw === 'number') return raw;
    if (typeof raw !== 'string' || raw.trim() === '') return Number.NaN;

    const value = raw.trim();
    const dotIndex = value.lastIndexOf('.');
    const commaIndex = value.lastIndexOf(',');
    let normalized = value;

    if (dotIndex >= 0 && commaIndex >= 0) {
      normalized = commaIndex > dotIndex ? value.replace(/\./g, '').replace(',', '.') : value.replace(/,/g, '');
    } else if (commaIndex >= 0) {
      normalized = value.replace(',', '.');
    }

    return Number(normalized);
  }

  private parseTimestamp(raw: string | number | undefined): number | undefined {
    if (typeof raw === 'number') return raw < 1_000_000_000_000 ? raw * 1000 : raw;
    if (typeof raw !== 'string' || raw.trim() === '') return undefined;

    const numeric = Number(raw);
    if (Number.isFinite(numeric)) return numeric < 1_000_000_000_000 ? numeric * 1000 : numeric;

    const timestamp = Date.parse(raw);
    return Number.isFinite(timestamp) ? timestamp : undefined;
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error) return `${error.name}: ${error.message}`;
    if (typeof error === 'string') return error;
    try {
      return JSON.stringify(error) ?? String(error);
    } catch {
      return String(error);
    }
  }

  protected render(): TemplateResult {
    if (!this.config) return html``;
    if (!this.hass) return html`<ha-card><div class="message">Waiting for Home Assistant…</div></ha-card>`;

    const configuredSeries = this.config.series.filter((series) => series.entity);
    if (configuredSeries.length === 0) {
      return html`<ha-card><div class="message">Select at least one sensor.</div></ha-card>`;
    }
    const missingEntity = configuredSeries.find((series) => !this.hass.states[series.entity]);
    if (missingEntity) {
      return html`<ha-card><div class="message error">Entity not found: ${missingEntity.entity}</div></ha-card>`;
    }
    if (this.historyError) {
      return html`<ha-card><div class="message error">History error: ${this.historyError}</div></ha-card>`;
    }

    const series: HistoryChartSeries[] = configuredSeries.map((config, index) => ({
      entity: config.entity,
      label: config.name || this.hass.states[config.entity]?.attributes.friendly_name || config.entity,
      color: config.color || COLORS[index % COLORS.length],
      points: this.samples[config.entity] ?? [],
    }));
    const points = series.flatMap((entry) => entry.points);
    const title = this.config.title || 'Sensor history';
    const xLabel = this.config.x_axis_label || 'Time';
    const defaultYLabel =
      this.hass.states[configuredSeries[0].entity]?.attributes.unit_of_measurement ?? configuredSeries[0].entity;
    const yLabel = this.config.y_axis_label || String(defaultYLabel);
    const plotWidth = SVG_WIDTH - PLOT.left - PLOT.right;
    const plotHeight = SVG_HEIGHT - PLOT.top - PLOT.bottom;
    const range = this.getTimeRange(points);
    const { valueMin, valueMax } = points.reduce(
      (extent, point) => ({
        valueMin: Math.min(extent.valueMin, point.value),
        valueMax: Math.max(extent.valueMax, point.value),
      }),
      { valueMin: Number.POSITIVE_INFINITY, valueMax: Number.NEGATIVE_INFINITY },
    );
    const minValue = Number.isFinite(valueMin) ? valueMin : 0;
    const maxValue = Number.isFinite(valueMax) ? valueMax : 1;
    const valuePadding = maxValue === minValue ? Math.abs(minValue) * 0.05 || 1 : (maxValue - minValue) * 0.05;
    const yMin = minValue - valuePadding;
    const yMax = maxValue + valuePadding;
    const xToCoord = (timestamp: number): number =>
      PLOT.left + ((timestamp - range.start) / (range.end - range.start || 1)) * plotWidth;
    const yToCoord = (value: number): number => PLOT.top + ((yMax - value) / (yMax - yMin || 1)) * plotHeight;
    const yTicks = Array.from({ length: 5 }, (_, index) => yMin + ((yMax - yMin) * index) / 4);
    const xTicks = Array.from({ length: 5 }, (_, index) => range.start + ((range.end - range.start) * index) / 4);
    const dateOptions: Intl.DateTimeFormatOptions =
      (this.config.period_days ?? 1) > 1
        ? { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
        : { hour: '2-digit', minute: '2-digit' };

    return html`
      <ha-card .header=${title}>
        <div class="chart-wrap">
          ${this.loading ? html`<div class="loading">Loading history…</div>` : ''}
          ${points.length > 0
            ? html`
                <svg viewBox="0 0 ${SVG_WIDTH} ${SVG_HEIGHT}" role="img" aria-label="${title}: ${xLabel}">
                  ${yTicks.map((tick) => {
                    const y = yToCoord(tick);
                    return html`
                      <line class="grid" x1=${PLOT.left} x2=${SVG_WIDTH - PLOT.right} y1=${y} y2=${y}></line>
                      <text class="tick" x=${PLOT.left - 8} y=${y + 4} text-anchor="end">
                        ${this.formatNumber(tick)}
                      </text>
                    `;
                  })}
                  ${xTicks.map((tick) => {
                    const x = xToCoord(tick);
                    return html`
                      <line class="grid vertical" x1=${x} x2=${x} y1=${PLOT.top} y2=${SVG_HEIGHT - PLOT.bottom}></line>
                      <text class="tick" x=${x} y=${SVG_HEIGHT - PLOT.bottom + 18} text-anchor="middle">
                        ${new Date(tick).toLocaleString(this.hass.language || undefined, dateOptions)}
                      </text>
                    `;
                  })}
                  ${series.map((entry) => {
                    const path = entry.points
                      .map(
                        (point, index) =>
                          `${index === 0 ? 'M' : 'L'} ${xToCoord(point.timestamp)} ${yToCoord(point.value)}`,
                      )
                      .join(' ');
                    return html`
                      <path class="series-line" d=${path} stroke=${entry.color}>
                        <title>${entry.label}</title>
                      </path>
                    `;
                  })}
                  <line
                    class="axis"
                    x1=${PLOT.left}
                    x2=${SVG_WIDTH - PLOT.right}
                    y1=${SVG_HEIGHT - PLOT.bottom}
                    y2=${SVG_HEIGHT - PLOT.bottom}
                  ></line>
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
                    ${yLabel}
                  </text>
                </svg>
                <div class="legend">
                  ${series.map(
                    (entry) => html`
                      <span class="legend-item">
                        <span class="swatch" style="background:${entry.color}"></span>${entry.label}
                      </span>
                    `,
                  )}
                </div>
              `
            : html`
                <div class="message">
                  ${this.loading
                    ? 'Waiting for timestamped numeric history…'
                    : 'No timestamped numeric history was returned. Check the browser console for the history response and processing stage.'}
                </div>
              `}
          <div class="period">Last ${this.formatNumber(this.config.period_days ?? 1)} days</div>
        </div>
      </ha-card>
    `;
  }

  private getTimeRange(points: HistoryPoint[]): HistoryRange {
    if (this.historyRange) return this.historyRange;
    if (points.length === 0) {
      const now = Date.now();
      return { start: now - 86400000, end: now };
    }
    return {
      start: points[0].timestamp,
      end: points[points.length - 1].timestamp,
    };
  }

  private formatNumber(value: number): string {
    return Number(value.toPrecision(4)).toLocaleString('en-GB');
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
    .vertical {
      stroke-dasharray: 2 6;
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
    .series-line {
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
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
      height: 3px;
      border-radius: 2px;
    }
    .period {
      color: var(--secondary-text-color);
      font-size: 11px;
      text-align: right;
      padding: 0 8px 4px;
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
  name: 'Time History Card',
  description: 'Plot numeric sensor history over time.',
});
