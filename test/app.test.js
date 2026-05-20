const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { app, register, resetMetrics } = require('../app');

test.beforeEach(async () => {
  if (typeof resetMetrics === 'function') {
    await resetMetrics();
  }
});

test('GET /hello returns a greeting payload', async () => {
  const response = await request(app)
    .get('/hello')
    .expect('Content-Type', /json/)
    .expect(200);

  assert.equal(response.body.message, 'hello');
  assert.match(response.body.timestamp, /^\d{4}-\d{2}-\d{2}T/);
});

test('GET /health returns service health payload', async () => {
  const response = await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200);

  assert.deepEqual(response.body.status, 'ok');
});

test('GET /metrics exposes Prometheus metrics', async () => {
  await request(app).get('/hello').expect(200);

  const response = await request(app)
    .get('/metrics')
    .expect(200);

  assert.match(response.headers['content-type'], /text\/plain/);
  assert.match(response.text, /http_requests_total/);
  assert.match(response.text, /http_request_duration_seconds/);
  assert.match(response.text, /process_cpu_user_seconds_total|nodejs_eventloop_lag_seconds/);

  const metrics = await register.metrics();
  assert.match(metrics, /http_requests_total\{.*route="\/hello".*status_code="200".*\} 1/);
});
