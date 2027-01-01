# Sensor Time History Card

![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Lovelace-blue.svg)
![Sensor Time History preview](assets/histogram-card-preview.svg)

A Home Assistant Lovelace card that plots numeric sensor history over time. Add one or more sensors and configure the history period, line colors, and axis labels in the visual editor.

## Installation

Install **Sensor Time History Card** through HACS/Marketplace, or download `ha-histogram-card.js` from a release and place it in `<config>/www/`. For a manual installation, add this dashboard resource:

```yaml
resources:
  - url: /local/ha-histogram-card.js
    type: module
```

## Configuration

Add **Time History Card** from the card picker, then configure:

- One or more numeric sensor series; each can have its own label and line color.
- A history period (1 day by default).
- Optional horizontal and vertical axis labels.

The card subscribes to Home Assistant's `history/stream` WebSocket feed, including the state active at the start of the selected period and subsequent updates. Sensor states must be numeric and have timestamps to be plotted.

If history retrieval or processing fails, the card logs the pipeline stage, request, error, and any response received to the browser console. When the response contains no plottable points, it logs the raw response and a warning there as well.

```yaml
type: custom:histogram-card
title: Network throughput
period_days: 1
x_axis_label: Time
y_axis_label: KiB/s
series:
  - entity: sensor.m9plus_kib_s_received
    name: Downloads
    color: "#03a9f4"
```

## Development

Requires Node.js 24 and Yarn 4.

```sh
yarn install
yarn build
```
