import { LitElement, html, css, TemplateResult, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { HistogramCardConfig, SeriesResult } from './types';
import { CARD_VERSION, DEFAULT_TIME_PERIOD_DAYS } from './const';
import { loadAllSeries } from './utils';
import { localize } from './localize/localize';
import './editor';

/* eslint-disable no-console */
console.info(
  `%c HA-HISTOGRAM-CARD %c v${CARD_VERSION} `,
  'color: white; background: #3b82f6; font-weight: 700;',
  'color: #3b82f6; background: white; font-weight: 700;'
);

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: 'ha-histogram-card',
  name: 'Histogram Card',
  description: 'Displays historical sensor measurements as a customizable histogram with overlaid series.',
  preview: false,
});

@customElement('ha-histogram-card')
export class HistogramCard extends LitElement {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement('ha-histogram-card-editor') as LovelaceCardEditor;
  }

  public static getStubConfig(): HistogramCardConfig {
    return {
      type: 'custom:ha-histogram-card',
      title: 'Sensor Histogram',
      y_axis_mode: 'count',
      time_period_days: DEFAULT_TIME_PERIOD_DAYS,
      bar_width: 80,
      gap_width: 4,
      show_data_labels: true,
      data_label_position: 'top',
      series: [],
    };
  }

  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: HistogramCardConfig;
  @state() private _results: SeriesResult[] = [];
  @state() private _loading = false;
  @state() private _error?: string;
  private _lastFetch = 0;
  private _configSignature = '';

  public setConfig(config: HistogramCardConfig): void {
    if (!config) throw new Error('Invalid configuration');
    const nextConfig: HistogramCardConfig = {
      ...config,
      y_axis_mode: config.y_axis_mode ?? 'count',
      time_period_days: config.time_period_days ?? DEFAULT_TIME_PERIOD_DAYS,
      bar_width: config.bar_width ?? 80,
      gap_width: config.gap_width ?? 4,
      show_data_labels: config.show_data_labels ?? true,
      data_label_position: config.data_label_position ?? 'top',
      series: config.series ?? [],
    };
    const nextSig = JSON.stringify(nextConfig);
    this._config = nextConfig;
    if (nextSig !== this._configSignature) {
      this._configSignature = nextSig;
      this._lastFetch = 0;
    }
  }

  public getCardSize(): number {
    return 4;
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (!this.hass || !this._config) return;
    const hasEntity = this._config.series.some((s) => Boolean(s.entity));
    if (!hasEntity) return;
    const now = Date.now();
    if (!this._loading && (this._lastFetch === 0 || now - this._lastFetch > 60000)) {
      this._fetchData();
    }
  }

  private async _fetchData(): Promise<void> {
    if (!this._config.series || this._config.series.length === 0) {
      this._results = [];
      return;
    }
    this._loading = true;
    this._error = undefined;
    this._lastFetch = Date.now();
    try {
      this._results = await loadAllSeries(
        this.hass,
        this._config.series,
        this._config.time_period_days ?? DEFAULT_TIME_PERIOD_DAYS,
        this._config.y_axis_mode || 'count'
      );
    } catch (err: any) {
      this._error = err?.message || 'Failed to fetch sensor history.';
    } finally {
      this._loading = false;
    }
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;

    if (!this._config.series || this._config.series.length === 0) {
      return html`
        <ha-card .header=${this._config.title || 'Histogram Card'}>
          <div class="card-content muted">${localize('common.no_entity')}</div>
        </ha-card>
      `;
    }

    if (this._loading && this._results.length === 0) {
      return html`
        <ha-card .header=${this._config.title || 'Histogram Card'}>
          <div class="card-content muted">${localize('common.loading')}</div>
        </ha-card>
      `;
    }

    if (this._error) {
      return html`
        <ha-card .header=${this._config.title || 'Histogram Card'}>
          <div class="card-content error">${this._error}</div>
        </ha-card>
      `;
    }

    const maxBins = Math.max(...this._results.map((r) => r.bins.length), 0);
    const maxValue = Math.max(
      ...this._results.flatMap((r) => r.bins.map((b) => b.value)),
      1
    );

    const yAxisMode = this._config.y_axis_mode || 'count';
    const yLabel =
      this._config.y_axis_label ||
      (yAxisMode === 'percentage' ? 'Percentage (%)' : 'Count');
    const xLabel =
      this._config.x_axis_label ||
      this._results[0]?.label ||
      'Sensor Value';
    const barWidth = Math.min(100, Math.max(10, this._config.bar_width ?? 80));
    const gapWidth = Math.max(0, this._config.gap_width ?? 4);
    const showLabels = Boolean(this._config.show_data_labels);
    const labelPos = this._config.data_label_position || 'top';

    return html`
      <ha-card .header=${this._config.title || ''}>
        <div class="card-content">
          <div class="legend">
            ${this._results.map(
              (r) => html`
                <div class="legend-item">
                  <span class="swatch" style="background:${r.color}"></span>
                  <span>${r.label} (n=${r.total})</span>
                </div>
              `
            )}
          </div>

          <div class="chart-wrapper">
            <div class="y-axis-label">${yLabel}</div>
            <div class="bars-area" style="gap:${gapWidth}px">
              ${Array.from({ length: maxBins }).map((_, binIdx) => {
                const primaryBin = this._results[0]?.bins[binIdx];
                return html`
                  <div class="bin-slot">
                    <div class="bar-overlay-container">
                      ${this._results.map((res) => {
                        const bin = res.bins[binIdx];
                        if (!bin) return html``;
                        const heightPct = (bin.value / maxValue) * 100;
                        const formattedVal =
                          yAxisMode === 'percentage'
                            ? `${bin.percentage.toFixed(1)}%`
                            : `${bin.count}`;
                        return html`
                          <div
                            class="bar"
                            title="${res.label} [${bin.label}]: ${formattedVal}"
                            style="height:${heightPct}%;width:${barWidth}%;background:${res.color};opacity:${this._results.length > 1 ? 0.65 : 1};"
                          >
                            ${showLabels && bin.value > 0
                              ? html`<span class="data-label pos-${labelPos}">${formattedVal}</span>`
                              : html``}
                          </div>
                        `;
                      })}
                    </div>
                    <div class="bin-label">${primaryBin?.label || ''}</div>
                  </div>
                `;
              })}
            </div>
          </div>

          <div class="x-axis-label">${xLabel}</div>
        </div>
      </ha-card>
    `;
  }

  static styles = css`
    .card-content {
      padding: 16px;
    }
    .muted {
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #ef4444);
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 12px;
      font-size: 12px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .chart-wrapper {
      display: flex;
      align-items: stretch;
      height: 220px;
    }
    .y-axis-label {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      text-align: center;
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-right: 8px;
    }
    .bars-area {
      flex: 1;
      display: flex;
      align-items: flex-end;
      border-left: 1px solid var(--divider-color, #ccc);
      border-bottom: 1px solid var(--divider-color, #ccc);
      padding: 12px 4px 0 4px;
    }
    .bin-slot {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;
    }
    .bar-overlay-container {
      position: relative;
      flex: 1;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    .bar {
      position: absolute;
      bottom: 0;
      border-radius: 3px 3px 0 0;
      transition: height 0.25s ease;
      display: flex;
      justify-content: center;
    }
    .data-label {
      position: absolute;
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pos-top {
      top: -16px;
      color: var(--primary-text-color);
    }
    .pos-middle {
      top: 50%;
      transform: translateY(-50%);
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
    .pos-bottom {
      bottom: 2px;
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
    .bin-label {
      font-size: 10px;
      color: var(--secondary-text-color);
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .x-axis-label {
      text-align: center;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 8px;
    }
  `;
}
