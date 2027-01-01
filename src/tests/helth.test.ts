import request from 'supertest';
import app from '../app.js';

test('health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
});