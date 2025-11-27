import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
const origins = [process.env.FRONTEND_URL, process.env.SUPERADMIN_URL].filter(Boolean) as string[];
app.use(cors({
  origin: origins
}));
app.use(express.json());

// Routes
app.use('/auth', authRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Saga Backend API');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});