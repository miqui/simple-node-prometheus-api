# simple-node-prometheus-api

A minimal Express REST API instrumented with Prometheus using `prom-client`.

## Endpoints

- `GET /hello` → returns a simple JSON greeting payload
- `GET /health` → returns a simple JSON health payload
- `GET /metrics` → returns Prometheus text exposition format for scraping

## Run locally

```bash
npm install
npm start
```

The API listens on `http://localhost:3000` by default.

## Test

```bash
npm test
```

## Prometheus scrape config

An example target configuration is available at:

- `prometheus/prometheus.yml`

Point Prometheus at `localhost:3000` and scrape the `/metrics` path.
