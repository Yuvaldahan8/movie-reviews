import 'dotenv/config';
import express from 'express';
import { connectDB } from './config/db.js';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error('MONGO_URI is missing in .env');
}

const port = process.env.PORT || 3000;

await connectDB(uri);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});