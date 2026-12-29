import { LitElement, css, html, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { fireEvent, HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { BinMode, HistogramCardConfig, HistogramSeriesConfig } from './types';

const COLORS = ['#03a9f4', '#ff9800', '#4caf50', '#e91e63', '#9c27b0', '#00bcd4'];

@customElement('histogram-card-editor')
export class HistogramCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config?: HistogramCardConfig;
  @state() private limitsText: Record<number, string> = {};
  @state() private limitsError: Record<number, string> = {};

  public setConfig(config: HistogramCardConfig): void {
    this.config = structuredClone(config);
    this.limitsText = {};
    this.limitsError = {};
    this.requestUpdate();
  }

  protected render(): TemplateResult {
    if (!this.config || !this.hass) return html``;
    return html`
      <section>
        <h3>Histogram</h3>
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
          .value=${this.config.period_days ?? 10}
          label="History period (days)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('period_days', Number(event.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{
            select: {
              mode: 'dropdown',
              options: [
                { value: 'count', label: 'Count' },
                { value: 'percentage', label: 'Percentage' },
              ],
            },
          }}
          .value=${this.config.y_axis ?? 'count'}
          label="Y-axis values"
          @value-changed=${(event: CustomEvent) => this.updateConfig('y_axis', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${this.config.x_axis_label ?? ''}
          label="X-axis label (defaults to sensor name)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('x_axis_label', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ text: {} }}
          .value=${this.config.y_axis_label ?? ''}
          label="Y-axis label (defaults to selected measure)"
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

      <section>
        <h3>Graph</h3>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ number: { min: 1, max: 100, step: 1, mode: 'slider' } }}
          .value=${this.config.bar_width ?? 100}
          label="Bar width (%)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('bar_width', Number(event.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ number: { min: 0, max: 40, step: 1, mode: 'slider' } }}
          .value=${this.config.gap_width ?? 2}
          label="Gap width (pixels)"
          @value-changed=${(event: CustomEvent) => this.updateConfig('gap_width', Number(event.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{ boolean: {} }}
          .value=${this.config.show_data_labels ?? false}
          label="Show data labels"
          @value-changed=${(event: CustomEvent) => this.updateConfig('show_data_labels', event.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{
            select: {
              mode: 'dropdown',
              options: [
                { value: 'top', label: 'Top' },
                { value: 'middle', label: 'Middle' },
                { value: 'bottom', label: 'Bottom' },
              ],
            },
          }}
          .value=${this.config.label_position ?? 'top'}
          label="Data label position"
          @value-changed=${(event: CustomEvent) => this.updateConfig('label_position', event.detail.value)}
        ></ha-selector>
      </section>
    `;
  }

  private renderSeries(series: HistogramSeriesConfig, index: number): TemplateResult {
    const mode = series.bin_mode ?? 'count';
    const limits = this.limitsText[index] ?? (series.bin_limits ?? []).join(', ');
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
          <span>Bar color</span>
          <input
            type="color"
            .value=${series.color ?? COLORS[index % COLORS.length]}
            @change=${(event: Event) =>
              this.updateSeries(index, 'color', (event.currentTarget as HTMLInputElement).value)}
          />
        </label>
        <ha-selector
          .hass=${this.hass}
          .selector=${{
            select: {
              mode: 'dropdown',
              options: [
                { value: 'count', label: 'Number of bins' },
                { value: 'size', label: 'Fixed bin size' },
                { value: 'custom', label: 'Custom bin limits' },
              ],
            },
          }}
          .value=${mode}
          label="Bin definition"
          @value-changed=${(event: CustomEvent) => this.updateSeries(index, 'bin_mode', event.detail.value as BinMode)}
        ></ha-selector>
        ${mode === 'count'
          ? html`
              <ha-selector
                .hass=${this.hass}
                .selector=${{ number: { min: 1, max: 100, step: 1, mode: 'box' } }}
                .value=${series.bin_count ?? 10}
                label="Number of bins"
                @value-changed=${(event: CustomEvent) =>
                  this.updateSeries(index, 'bin_count', Number(event.detail.value))}
              ></ha-selector>
            `
          : ''}
        ${mode === 'size'
          ? html`
              <ha-selector
                .hass=${this.hass}
                .selector=${{ number: { min: 0.000001, step: 0.1, mode: 'box' } }}
                .value=${series.bin_size ?? 1}
                label="Bin size"
                @value-changed=${(event: CustomEvent) =>
                  this.updateSeries(index, 'bin_size', Number(event.detail.value))}
              ></ha-selector>
            `
          : ''}
        ${mode === 'custom'
          ? html`
              <ha-selector
                .hass=${this.hass}
                .selector=${{ text: {} }}
                .value=${limits}
                label="Bin limits (comma-separated, ascending)"
                @value-changed=${(event: CustomEvent) => this.updateLimits(index, String(event.detail.value ?? ''))}
              ></ha-selector>
              ${this.limitsError[index] ? html`<div class="error">${this.limitsError[index]}</div>` : ''}
            `
          : ''}
      </div>
    `;
  }

  private updateConfig<K extends keyof HistogramCardConfig>(key: K, value: HistogramCardConfig[K] | ''): void {
    if (!this.config) return;
    const next = { ...this.config };
    if (value === '') delete next[key];
    else next[key] = value as HistogramCardConfig[K];
    this.commit(next);
  }

  private updateSeries<K extends keyof HistogramSeriesConfig>(
    index: number,
    key: K,
    value: HistogramSeriesConfig[K] | '',
  ): void {
    if (!this.config) return;
    const series = [...this.config.series];
    const updated = { ...series[index] };
    if (value === '') delete updated[key];
    else updated[key] = value as HistogramSeriesConfig[K];
    series[index] = updated;
    this.commit({ ...this.config, series });
  }

  private updateLimits(index: number, text: string): void {
    this.limitsText = { ...this.limitsText, [index]: text };
    const limits = text.split(',').map((item) => Number(item.trim()));
    const valid =
      limits.length >= 2 &&
      limits.every(Number.isFinite) &&
      limits.every((value, i) => i === 0 || value > limits[i - 1]);
    this.limitsError = {
      ...this.limitsError,
      [index]: valid ? '' : 'Enter at least two unique, ascending numbers separated by commas.',
    };
    if (valid) this.updateSeries(index, 'bin_limits', limits);
    this.requestUpdate();
  }

  private addSeries(): void {
    if (!this.config) return;
    this.commit({
      ...this.config,
      series: [
        ...this.config.series,
        { entity: '', bin_mode: 'count', bin_count: 10, color: COLORS[this.config.series.length % COLORS.length] },
      ],
    });
  }

  private removeSeries(index: number): void {
    if (!this.config) return;
    this.commit({ ...this.config, series: this.config.series.filter((_, seriesIndex) => seriesIndex !== index) });
  }

  private commit(config: HistogramCardConfig): void {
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
    button {
      background: var(--primary-color);
      border: 0;
      border-radius: 4px;
      color: var(--text-primary-color, white);
      cursor: pointer;
      padding: 7px 12px;
    }
    button.remove {
      background: transparent;
      color: var(--error-color, #db4437);
    }
    .series {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      margin: 12px 0;
      padding: 10px 12px 2px;
    }
    .color-row {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .color-row input {
      height: 34px;
      width: 52px;
    }
    .error {
      color: var(--error-color, #db4437);
      font-size: 12px;
      margin: -8px 0 14px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'histogram-card-editor': HistogramCardEditor;
  }
}
