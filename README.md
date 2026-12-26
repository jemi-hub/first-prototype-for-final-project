# Agricultural Robot Dashboard

A web dashboard prototype for my graduation project: an intelligent agricultural robot that monitors soil and crop readings and sends them to a web page.

This is an early front-end prototype. **The dashboard runs on simulated sensor data, not a live feed.** `script.js` generates random sample readings so the layout can be built and reviewed before the robot hardware sends real data. There is no live API, no database and no production deployment behind it.

## What the page does

- **Sensor cards** for six readings: soil moisture, soil humidity, soil pH, soil fertility (TDS), temperature and ambient humidity. Each card shows the current value, a progress bar and the time it was last updated.
- **Readings table** listing the most recent readings, newest first, capped at the last 20 rows and refreshed every 10 minutes.
- **Averages, minimums and maximums** across the readings currently in the table, from the `calculateAverages()` and `getMinMaxValues()` helpers in `script.js`. They print to the browser console; they are not wired into the page yet.
- A short explanation of how the robot works and the sensors it carries.
- Responsive layout for phone, tablet and desktop.

## Stack

- HTML, CSS and JavaScript. No build step and no framework of its own.
- Bootstrap 5 for layout and Font Awesome for icons, both loaded from CDNs in `index.html`.
- `styles.css` holds the styling and animations, `script.js` the sample data generator, fetch logic, table and analytics helpers.

## Running it locally

1. Download or clone this repository.
2. Open `index.html` in any modern browser. Double-clicking the file is enough; no server is required.
3. If you prefer a local server, run `python3 -m http.server` in the project folder and open http://localhost:8000.

`API_ENDPOINT` at the top of `script.js` is a placeholder (`https://example.com/api/data`). While it points nowhere, the page falls back to the simulated readings. `sample-data.json` shows the JSON shape the page expects once real data exists: `soilMoisture`, `soilHumidity`, `soilPH`, `soilTDS`, `temperature`, `humidity`, `timestamp`.

## Status

Prototype, work in progress. Simulated data only.
