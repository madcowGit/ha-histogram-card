# ha-histogram-card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A custom Home Assistant Lovelace card that fetches historical sensor data (using `history/period` API and `recorder/statistics_during_period` WebSocket fallback, inspired by [apexcharts-card](https://github.com/RomRider/apexcharts-card)) and renders it as a configurable histogram.

Based on the [boilerplate-card](https://github.com/custom-cards/boilerplate-card) structure.

## Screenshot

![Histogram Card Preview](docs/screenshot.svg)

## Installation

### HACS (Home Assistant Community Store)
1. Open **HACS** in Home Assistant.
2. Go to **Frontend** (or search for **Histogram Card** if added to default repo).
3. Click **⋮** → **Custom repositories**.
4. Add `https://github.com/madcowGit/ha-histogram-card` with category **Lovelace** / **Dashboard**.
5. Install **Histogram Card** and reload your browser.

### Manual Build
```bash
npm install
npm run build
```
Copy `dist/ha-histogram-card.js` to `/config/www/` and add it as a Lovelace resource.

## Publishing a Release for HACS
1. Push this repository to GitHub (`main` branch).
2. Create and push a version tag:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```
3. The included `.github/workflows/release.yml` workflow will automatically build `dist/ha-histogram-card.js` and attach it to the GitHub Release, which HACS downloads automatically.

## Configuration Options

All options can be configured directly in the **Visual Editor (GUI)** or via YAML:

```yaml
type: custom:ha-histogram-card
title: Living Room Temperature Distribution
y_axis_mode: percentage # 'count' | 'percentage'
time_period_days: 10
x_axis_label: "" # defaults to first series friendly name
y_axis_label: "" # defaults to mode label
bar_width: 80 # percentage of slot width (10-100)
gap_width: 4 # px gap between bins
show_data_labels: true
data_label_position: top # 'top' | 'middle' | 'bottom'
series:
  - entity: sensor.living_room_temperature
    name: Living Room
    color: "#3b82f6"
    bin_mode: count # 'count' | 'size' | 'custom'
    bin_count: 10
  - entity: sensor.bedroom_temperature
    name: Bedroom
    color: "#10b981"
    bin_mode: size
    bin_size: 1.5
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#f59e0b"
    bin_mode: custom
    bin_limits: [0, 5, 10, 15, 20, 25]
```
