import { LitElement, css, html, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { HistoryCardConfig, HistoryChartSeries, HistoryPoint, HistoryStreamMessage } from './types';

const COLORS = ['#03a9f4', '#ff9800', '#4caf50', '#e91e63', '#9c27b0', '#00bcd4'];
const SVG_WIDTH = 800;
const SVG_HEIGHT = 360;
const PLOT = { left: 64, right: 20, top: 24, bottom: 58 };
const REQUEST_TIMEOUT_MS = 30_000;
const EMPTY_HISTORY_WARNING_MS = 500;
const RETRY_DELAY_MS = 30_000;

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

  private historyTimeout?: number;
  private emptyHistoryTimer?: number;
  private retryTimer?: number;
  private unsubscribeHistory?: () => void;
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
    if (this.hass && this.config) this.loadHistory();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('config') || changed.has('hass')) this.loadHistory();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this.requestId += 1;
    this.historyKey = '';
    this.stopHistoryStream();
    if (this.retryTimer !== undefined) window.clearTimeout(this.retryTimer);
    this.retryTimer = undefined;
  }

  private stopHistoryStream(): void {
    if (this.historyTimeout !== undefined) window.clearTimeout(this.historyTimeout);
    if (this.emptyHistoryTimer !== undefined) window.clearTimeout(this.emptyHistoryTimer);
    this.historyTimeout = undefined;
    this.emptyHistoryTimer = undefined;
    this.unsubscribeHistory?.();
    this.unsubscribeHistory = undefined;
  }

  private loadHistory(force = false): void {
    if (!this.hass || !this.config) return;

    const entities = [...new Set(this.config.series.map((series) => series.entity).filter(Boolean))];
    const periodDays = Math.max(0.01, this.config.period_days ?? 1);
    const key = `${entities.join(',')}|${periodDays}`;
    if (!force && key === this.historyKey) return;
    this.historyKey = key;
    const requestId = ++this.requestId;
    this.stopHistoryStream();
    if (this.retryTimer !== undefined) window.clearTimeout(this.retryTimer);
    this.retryTimer = undefined;

    if (entities.length === 0) {
      this.samples = {};
      this.historyError = '';
      this.loading = false;
      return;
    }

    const end = new Date();
    const start = new Date(end.getTime() - periodDays * 86400000);
    const request = {
      type: 'history/stream',
      start_time: start.toISOString(),
      entity_ids: entities,
      include_start_time_state: true,
      significant_changes_only: false,
      minimal_response: false,
      no_attributes: true,
    };

    this.historyRange = { start: start.getTime(), end: end.getTime() };
    this.samples = {};
    this.loading = true;
    this.historyError = '';

    let receivedMessage = false;
    let lastRetrievedData: HistoryStreamMessage | undefined;
    let stage = 'subscribe to history/stream';
    const connection = this.hass.connection;
    this.historyTimeout = window.setTimeout(() => {
      if (requestId !== this.requestId || receivedMessage) return;
      this.failHistoryRequest(
        requestId,
        stage,
        request,
        lastRetrievedData,
        new Error(`No history stream message received within ${REQUEST_TIMEOUT_MS / 1000} seconds.`),
      );
    }, REQUEST_TIMEOUT_MS);

    try {
      const subscription = connection.subscribeMessage<HistoryStreamMessage>((history) => {
        if (requestId !== this.requestId) return;
        receivedMessage = true;
        lastRetrievedData = history;
        if (this.historyTimeout !== undefined) window.clearTimeout(this.historyTimeout);
        this.historyTimeout = undefined;

        try {
          stage = 'normalize history stream message';
          const now = Date.now();
          const windowStart = now - periodDays * 86400000;
          this.historyRange = { start: windowStart, end: now };
          const incoming = this.normalizeHistory(history, entities, windowStart, now);
          this.samples = this.mergeHistory(this.samples, incoming, windowStart);
          this.historyError = '';
          this.loading = false;

          if (this.emptyHistoryTimer === undefined) {
            this.emptyHistoryTimer = window.setTimeout(() => {
              this.emptyHistoryTimer = undefined;
              const pointCount = Object.values(this.samples).reduce((total, points) => total + points.length, 0);
              if (requestId === this.requestId && pointCount === 0) {
                console.warn('[histogram-card] History stream contained no timestamped numeric points.', {
                  stage: 'validate normalized history stream',
                  request,
                  retrievedData: lastRetrievedData,
                });
              }
            }, EMPTY_HISTORY_WARNING_MS);
          }
        } catch (error) {
          this.failHistoryRequest(requestId, stage, request, history, error);
        }
      }, request);

      subscription
        .then((unsubscribe) => {
          if (requestId !== this.requestId) {
            unsubscribe();
            return;
          }
          this.unsubscribeHistory = unsubscribe;
        })
        .catch((error: unknown) => {
          this.failHistoryRequest(requestId, stage, request, lastRetrievedData, error);
        });
    } catch (error) {
      this.failHistoryRequest(requestId, stage, request, lastRetrievedData, error);
    }
  }

  private normalizeHistory(
    history: HistoryStreamMessage,
    entities: string[],
    startTime: number,
    endTime: number,
  ): Record<string, HistoryPoint[]> {
    return Object.fromEntries(
      entities.map((entity) => {
        const points = (history.states[entity] ?? [])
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

  private mergeHistory(
    current: Record<string, HistoryPoint[]>,
    incoming: Record<string, HistoryPoint[]>,
    startTime: number,
  ): Record<string, HistoryPoint[]> {
    return Object.fromEntries(
      Object.entries(incoming).map(([entity, points]) => {
        const unique = new Map<string, HistoryPoint>();
        const previousPoints = current[entity] ?? [];
        const carryIn = previousPoints.filter((point) => point.timestamp < startTime).pop();
        const retained = [...previousPoints, ...points].filter((point) => point.timestamp >= startTime);
        if (carryIn && !retained.some((point) => point.timestamp === startTime)) {
          retained.unshift({ timestamp: startTime, value: carryIn.value });
        }
        retained.forEach((point) => unique.set(`${point.timestamp}:${point.value}`, point));
        return [entity, [...unique.values()].sort((a, b) => a.timestamp - b.timestamp)];
      }),
    );
  }

  private failHistoryRequest(
    requestId: number,
    stage: string,
    request: object,
    retrievedData: unknown,
    error: unknown,
  ): void {
    if (requestId !== this.requestId) return;
    this.historyError = `${stage}: ${this.errorMessage(error)}`;
    this.loading = false;
    this.requestId += 1;
    this.stopHistoryStream();
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = undefined;
      this.loadHistory(true);
    }, RETRY_DELAY_MS);
    console.error('[histogram-card] Time-history pipeline failed.', {
      stage,
      request,
      retrievedData,
      error,
    });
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
