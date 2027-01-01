import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import User from '../models/user.js';
import { connectDB } from '../config/db.js';
import bcrypt from 'bcrypt';

beforeAll(async () => {
  await connectDB(process.env.MONGO_URI!);
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
});
test('register without password returns 400', async () => {
  const res = await request(app)
    .post('/auth/register')
    .send({ email: 'yuval2@test.com' });

  expect(res.status).toBe(400);
});
test('register creates a new user', async () => {
  const res = await request(app)
    .post('/auth/register')
    .send({ email: 'yuval@test.com', password: '123456' });

  expect(res.status).toBe(201);
  expect(res.body.email).toBe('yuval@test.com');
  expect(res.body.password).toBeUndefined();
  const saved = await User.findOne({ email: 'yuval@test.com' });
  expect(saved).not.toBeNull();
  expect(saved!.password).not.toBe('123456');
  const isMatch = await bcrypt.compare('123456', saved!.password);
  expect(isMatch).toBe(true);
});
test('register with existing email returns 409', async () => {
  const details = { email: 'yuval3@test.com', password: '123456' };

  await request(app).post('/auth/register').send(details);
  const res = await request(app).post('/auth/register').send(details);

  expect(res.status).toBe(409);
});
test('login returns an access token', async () => {
  const details = { email: 'yuval4@test.com', password: '123456' };
  await request(app).post('/auth/register').send(details);

  const res = await request(app).post('/auth/login').send(details);

  expect(res.status).toBe(200);
  expect(res.body.accessToken).toBeDefined();
});

test('login with wrong password returns 401', async () => {
  const email = 'yuval5@test.com';
  await request(app).post('/auth/register').send({ email, password: '123456' });

  const res = await request(app).post('/auth/login').send({ email, password: 'wrong' });

  expect(res.status).toBe(401);
});