# Histogram Card

![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Lovelace-blue.svg)
![Histogram Card preview](assets/histogram-card-preview.svg)

A Home Assistant Lovelace card that turns numeric sensor history into configurable histograms. Use one or more sensors, with independent bin definitions per series, and configure the graph from the visual editor.

## Installation

Install **Histogram Card** through HACS/Marketplace, or download `ha-histogram-card.js` from a release and place it in `<config>/www/`. For a manual installation, add this dashboard resource:

```yaml
resources:
  - url: /local/ha-histogram-card.js
    type: module
```

## Visual editor

Add **Histogram Card** from the card picker, then configure:

- One or more numeric sensor series; each can have its own label, color, and bin definition.
- A history period (10 days by default) and count or percentage on the Y axis.
- Independent bin counts, fixed bin sizes, or explicit ascending bin limits for each series.
- Axis labels, bar width, gap width, data labels, and data-label position.

The card fetches sensor history from Home Assistant's recorder history websocket API, then refreshes it every five minutes. It includes the state active at the start of the selected period and one sample per recorded state change. Sensors need recorder history enabled and should have numeric states. Values outside explicitly configured custom-bin limits are omitted.

## YAML configuration

```yaml
type: custom:histogram-card
title: Indoor temperatures
period_days: 10
y_axis: percentage # count or percentage
x_axis_label: Temperature (°C)
y_axis_label: Share of readings
bar_width: 90 # percent of each bin width
gap_width: 2 # pixels
show_data_labels: true
label_position: top # top, middle, bottom
series:
  - entity: sensor.living_room_temperature
    name: Living room
    color: "#03a9f4"
    bin_mode: count
    bin_count: 12
  - entity: sensor.bedroom_temperature
    name: Bedroom
    color: "#ff9800"
    bin_mode: size
    bin_size: 1
  - entity: sensor.outdoor_temperature
    bin_mode: custom
    bin_limits: [-10, -5, 0, 5, 10, 15, 20, 25, 30]
```

`bin_mode` options are:

| Mode | Configuration | Behavior |
| --- | --- | --- |
| `count` | `bin_count` (default 10) | Divide that series' observed range into equal-width bins. |
| `size` | `bin_size` (default 1) | Use fixed-width bins aligned to multiples of the size. |
| `custom` | `bin_limits` | Use each adjacent pair of ascending values as a bin. At least two limits are required. |

Percentages are calculated independently for each series from its samples that fall inside its bins. A sample on the last upper boundary is included in the final bin.

## Development

Requires Node.js 24 and Yarn 4.

```sh
yarn install
yarn build
```
