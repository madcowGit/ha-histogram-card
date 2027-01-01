import { LitElement, css, html, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { fireEvent, HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { HistoryCardConfig, HistorySeriesConfig } from './types';

const COLORS = ['#03a9f4', '#ff9800', '#4caf50', '#e91e63', '#9c27b0', '#00bcd4'];

@customElement('histogram-card-editor')
export class HistogramCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config?: HistoryCardConfig;

  public setConfig(config: HistoryCardConfig): void {
    this.config = structuredClone(config);
    this.requestUpdate();
  }

  protected render(): TemplateResult {
    if (!this.config || !this.hass) return html``;
    return html`
      <section>
        <h3>Time history</h3>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${this.config.title ?? ''}
          label="Card title (optional)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('title', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ number: { min: 0.01, max: 3650, step: 0.5, mode: 'box' } }}
          .value=${this.config.period_days ?? 1}
          label="History period (days)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('period_days', Number(event.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${this.config.x_axis_label ?? ''}
          label="Horizontal axis label (optional)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('x_axis_label', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${this.config.y_axis_label ?? ''}
          label="Vertical axis label (defaults to sensor unit)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('y_axis_label', event.detail.value)}
        ></ha-selector>
      </section>

      <section>
        <div class="section-heading">
          <h3>Data series</h3>
          <button type="button" @click=${this.addSeries}>Add series</button>
        </div>
        ${this.config.series.map((series, index) => this.renderSeries(series, index))}
        ${this.config.series.length === 0 ? html`<p>Add a series and select a numeric sensor.</p>` : ''}
      </section>
    `;
  }

  private renderSeries(series: HistorySeriesConfig, index: number): TemplateResult {
    return html`
      <div class="series">
        <div class="section-heading">
          <strong>Series ${index + 1}</strong>
          <button class="remove" type="button" @click=${() => this.removeSeries(index)}>Remove</button>
        </div>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ entity: { domain: 'sensor' } }}
          .value=${series.entity}
          label="Sensor"
          @value-changed=${(event: CustomEvent) => this.updateSeries(index, 'entity', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${series.name ?? ''}
          label="Series name (optional)"
          @value-changed=${(event: CustomEvent) => this.updateSeries(index, 'name', event.detail.value)}
        ></ha-selector>
        <label class="color-row">
          <span>Line color</span>
          <input
            type="color"
            .value=${series.color ?? COLORS[index % COLORS.length]}
            @change=${(event: Event) =>
              this.updateSeries(index, 'color', (event.currentTarget as HTMLInputElement).value)}
          />
        </label>
      </div>
    `;
  }

  private updateConfig<K extends keyof HistoryCardConfig>(key: K, value: HistoryCardConfig[K] | ''): void {
    if (!this.config) return;
    const next = { ...this.config };
    if (value === '') delete next[key];
    else next[key] = value as HistoryCardConfig[K];
    this.commit(next);
  }

  private updateSeries<K extends keyof HistorySeriesConfig>(
    index: number,
    key: K,
    value: HistorySeriesConfig[K] | '',
  ): void {
    if (!this.config) return;
    const series = [...this.config.series];
    const updated = { ...series[index] };
    if (value === '') delete updated[key];
    else updated[key] = value as HistorySeriesConfig[K];
    series[index] = updated;
    this.commit({ ...this.config, series });
  }

  private addSeries(): void {
    if (!this.config) return;
    this.commit({
      ...this.config,
      series: [...this.config.series, { entity: '', color: COLORS[this.config.series.length % COLORS.length] }],
    });
  }

  private removeSeries(index: number): void {
    if (!this.config) return;
    this.commit({ ...this.config, series: this.config.series.filter((_, seriesIndex) => seriesIndex !== index) });
  }

  private commit(config: HistoryCardConfig): void {
    this.config = config;
    fireEvent(this, 'config-changed', { config });
    this.requestUpdate();
  }

  static styles = css`
    :host {
      display: block;
    }
    section {
      border-bottom: 1px solid var(--divider-color);
      padding: 8px 0 16px;
    }
    h3 {
      font-size: 15px;
      margin: 8px 0 14px;
    }
    ha-selector {
      display: block;
      margin: 0 0 14px;
    }
    .section-heading {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin: 8px 0;
    }
    .series {
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      margin: 12px 0;
      padding: 8px;
    }
    button {
      background: var(--primary-color);
      border: 0;
      border-radius: 4px;
      color: var(--text-primary-color, white);
      cursor: pointer;
      padding: 7px 12px;
    }
    .remove {
      background: transparent;
      color: var(--error-color, #db4437);
    }
    .color-row {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin: 8px 0;
    }
    input[type='color'] {
      border: 0;
      height: 32px;
      width: 48px;
    }
  `;
}
