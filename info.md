# Histogram Card

A custom Home Assistant Lovelace card built on the `boilerplate-card` architecture with historical data retrieval inspired by `apexcharts-card`.

## Features
- Full GUI configuration editor
- Overlay multiple sensor series, each with its own color and binning rules
- Binning modes: fixed number of bins, fixed bin size, or custom bin limit array
- Y-axis modes: `count` or `percentage`
- Configurable time period (default: `10 days`)
- Custom X/Y axis labels (defaults to the sensor's friendly name)
- Configurable bar width, gap width, and colors
- Optional data labels with `top`, `middle`, or `bottom` positioning
