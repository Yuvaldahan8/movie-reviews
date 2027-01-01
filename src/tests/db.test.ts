import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';

beforeAll(async () => {
  await connectDB(process.env.MONGO_URI!);
});

afterAll(async () => {
  await mongoose.disconnect();
});

test('tests use the test database', () => {
  expect(mongoose.connection.name).toBe('movie-reviews-test');
});