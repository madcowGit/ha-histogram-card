import { LitElement, html, css, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor, fireEvent } from 'custom-card-helpers';
import { BinMode, DataLabelPosition, HistogramCardConfig, HistogramSeriesConfig, YAxisMode } from './types';
import { DEFAULT_COLORS, DEFAULT_TIME_PERIOD_DAYS } from './const';
import { localize } from './localize/localize';

@customElement('ha-histogram-card-editor')
export class HistogramCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: HistogramCardConfig;

  public setConfig(config: HistogramCardConfig): void {
    this._config = {
      ...config,
      y_axis_mode: config.y_axis_mode ?? 'count',
      time_period_days: config.time_period_days ?? DEFAULT_TIME_PERIOD_DAYS,
      bar_width: config.bar_width ?? 80,
      gap_width: config.gap_width ?? 4,
      show_data_labels: config.show_data_labels ?? true,
      data_label_position: config.data_label_position ?? 'top',
      series: config.series ?? [],
    };
  }

  protected shouldUpdate(changedProps: Map<string, any>): boolean {
    if (changedProps.has('_config')) return true;
    // Only re-render when hass is first set, not on every state tick
    if (changedProps.has('hass') && !changedProps.get('hass')) return true;
    return false;
  }

  private _updateConfig(changes: Partial<HistogramCardConfig>): void {
    this._config = { ...this._config, ...changes };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _updateSeries(index: number, changes: Partial<HistogramSeriesConfig>): void {
    const series = [...(this._config.series || [])];
    series[index] = { ...series[index], ...changes };
    this._updateConfig({ series });
  }

  private _addSeries(): void {
    const series = [...(this._config.series || [])];
    series.push({
      entity: '',
      color: DEFAULT_COLORS[series.length % DEFAULT_COLORS.length],
      bin_mode: 'count',
      bin_count: 10,
      bin_size: 1,
      bin_limits: [0, 10, 20, 30],
    });
    this._updateConfig({ series });
  }

  private _removeSeries(index: number): void {
    const series = (this._config.series || []).filter((_, i) => i !== index);
    this._updateConfig({ series });
  }

  private _parseBinLimits(raw: string): number[] {
    return raw
      .split(',')
      .map((s) => parseFloat(s.trim()))
      .filter((n) => Number.isFinite(n));
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html``;
    }

    const sensorEntities = Object.keys(this.hass.states)
      .filter((e) => e.startsWith('sensor.') || e.startsWith('input_number.'))
      .sort();

    return html`
      <div class="editor-container">
        <div class="section-title">General</div>
        <div class="grid">
          <label>
            ${localize('editor.title')}
            <input
              type="text"
              .value=${this._config.title || ''}
              @input=${(e: Event) => this._updateConfig({ title: (e.target as HTMLInputElement).value })}
            />
          </label>
          <label>
            ${localize('editor.time_period_days')}
            <input
              type="number"
              min="1"
              .value=${String(this._config.time_period_days ?? DEFAULT_TIME_PERIOD_DAYS)}
              @input=${(e: Event) => this._updateConfig({ time_period_days: Number((e.target as HTMLInputElement).value) || 10 })}
            />
          </label>
          <label>
            ${localize('editor.y_axis_mode')}
            <select
              .value=${this._config.y_axis_mode || 'count'}
              @change=${(e: Event) => this._updateConfig({ y_axis_mode: (e.target as HTMLSelectElement).value as YAxisMode })}
            >
              <option value="count">Count</option>
              <option value="percentage">Percentage (%)</option>
            </select>
          </label>
          <label>
            ${localize('editor.x_axis_label')}
            <input
              type="text"
              placeholder="Auto (sensor name)"
              .value=${this._config.x_axis_label || ''}
              @input=${(e: Event) => this._updateConfig({ x_axis_label: (e.target as HTMLInputElement).value })}
            />
          </label>
          <label>
            ${localize('editor.y_axis_label')}
            <input
              type="text"
              placeholder="Auto (count / %)"
              .value=${this._config.y_axis_label || ''}
              @input=${(e: Event) => this._updateConfig({ y_axis_label: (e.target as HTMLInputElement).value })}
            />
          </label>
        </div>

        <div class="section-title">Graph Appearance</div>
        <div class="grid">
          <label>
            ${localize('editor.bar_width')}
            <input
              type="number"
              min="10"
              max="100"
              .value=${String(this._config.bar_width ?? 80)}
              @input=${(e: Event) => this._updateConfig({ bar_width: Number((e.target as HTMLInputElement).value) })}
            />
          </label>
          <label>
            ${localize('editor.gap_width')}
            <input
              type="number"
              min="0"
              max="24"
              .value=${String(this._config.gap_width ?? 4)}
              @input=${(e: Event) => this._updateConfig({ gap_width: Number((e.target as HTMLInputElement).value) })}
            />
          </label>
          <label class="checkbox-row">
            <input
              type="checkbox"
              .checked=${Boolean(this._config.show_data_labels)}
              @change=${(e: Event) => this._updateConfig({ show_data_labels: (e.target as HTMLInputElement).checked })}
            />
            ${localize('editor.show_data_labels')}
          </label>
          <label>
            ${localize('editor.data_label_position')}
            <select
              .disabled=${!this._config.show_data_labels}
              .value=${this._config.data_label_position || 'top'}
              @change=${(e: Event) => this._updateConfig({ data_label_position: (e.target as HTMLSelectElement).value as DataLabelPosition })}
            >
              <option value="top">Top</option>
              <option value="middle">Middle</option>
              <option value="bottom">Bottom</option>
            </select>
          </label>
        </div>

        <div class="section-title">Series</div>
        ${(this._config.series || []).map(
          (s, idx) => html`
            <div class="series-box">
              <div class="series-header">
                <strong>Series ${idx + 1}</strong>
                <button class="remove-btn" @click=${() => this._removeSeries(idx)}>Remove</button>
              </div>
              <div class="grid">
                <label>
                  Entity
                  <select
                    .value=${s.entity || ''}
                    @change=${(e: Event) => this._updateSeries(idx, { entity: (e.target as HTMLSelectElement).value })}
                  >
                    <option value="">-- Select sensor --</option>
                    ${sensorEntities.map((ent) => html`<option value=${ent}>${ent}</option>`)}
                  </select>
                </label>
                <label>
                  Custom Name
                  <input
                    type="text"
                    placeholder="Auto"
                    .value=${s.name || ''}
                    @input=${(e: Event) => this._updateSeries(idx, { name: (e.target as HTMLInputElement).value })}
                  />
                </label>
                <label>
                  Color
                  <input
                    type="color"
                    .value=${s.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length]}
                    @input=${(e: Event) => this._updateSeries(idx, { color: (e.target as HTMLInputElement).value })}
                  />
                </label>
                <label>
                  Bin Mode
                  <select
                    .value=${s.bin_mode || 'count'}
                    @change=${(e: Event) => this._updateSeries(idx, { bin_mode: (e.target as HTMLSelectElement).value as BinMode })}
                  >
                    <option value="count">Number of Bins</option>
                    <option value="size">Fixed Bin Size</option>
                    <option value="custom">Custom Bin Limits</option>
                  </select>
                </label>
                ${s.bin_mode === 'size'
                  ? html`
                      <label>
                        Bin Size
                        <input
                          type="number"
                          step="any"
                          min="0.01"
                          .value=${String(s.bin_size ?? 1)}
                          @input=${(e: Event) => this._updateSeries(idx, { bin_size: Number((e.target as HTMLInputElement).value) })}
                        />
                      </label>
                    `
                  : s.bin_mode === 'custom'
                  ? html`
                      <label>
                        Bin Limits (comma separated)
                        <input
                          type="text"
                          .value=${(s.bin_limits || []).join(', ')}
                          @change=${(e: Event) => this._updateSeries(idx, { bin_limits: this._parseBinLimits((e.target as HTMLInputElement).value) })}
                        />
                      </label>
                    `
                  : html`
                      <label>
                        Number of Bins
                        <input
                          type="number"
                          min="1"
                          max="100"
                          .value=${String(s.bin_count ?? 10)}
                          @input=${(e: Event) => this._updateSeries(idx, { bin_count: Number((e.target as HTMLInputElement).value) })}
                        />
                      </label>
                    `}
              </div>
              <label class="checkbox-row" style="margin-top:8px;">
                <input
                  type="checkbox"
                  .checked=${Boolean(s.use_statistics)}
                  @change=${(e: Event) => this._updateSeries(idx, { use_statistics: (e.target as HTMLInputElement).checked })}
                />
                Use Recorder Statistics API (if available)
              </label>
            </div>
          `
        )}
        <button class="add-btn" @click=${() => this._addSeries()}>+ ${localize('editor.add_series')}</button>
      </div>
    `;
  }

  static styles = css`
    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-family: var(--paper-font-body1_-_font-family);
    }
    .section-title {
      font-weight: 600;
      font-size: 14px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 4px;
      margin-top: 6px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }
    label {
      display: flex;
      flex-direction: column;
      font-size: 12px;
      gap: 4px;
    }
    .checkbox-row {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      margin-top: 16px;
    }
    input[type='text'],
    input[type='number'],
    select {
      padding: 6px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #000);
    }
    .series-box {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 10px;
      background: var(--secondary-background-color, #f8f9fa);
    }
    .series-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    .add-btn,
    .remove-btn {
      padding: 6px 10px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .add-btn {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      font-weight: 500;
    }
    .remove-btn {
      background: #ef4444;
      color: #fff;
      font-size: 11px;
    }
  `;
}
