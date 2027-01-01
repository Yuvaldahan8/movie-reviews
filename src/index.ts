import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error('MONGO_URI is missing in .env');
}

const port = process.env.PORT || 3000;

await connectDB(uri);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});