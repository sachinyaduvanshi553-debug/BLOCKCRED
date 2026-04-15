import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import * as dotenv from 'dotenv';
import issuerRoutes from './routes/issuerRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import verifierRoutes from './routes/verifierRoutes.js';
import { startIndexer } from './indexer/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/issuer', issuerRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/verifier', verifierRoutes);

// Health Check
app.get('/health', (req, res) => res.json({ status: 'OK', time: new Date() }));

// Database Connection
mongoose.connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    
    // Start Server
    app.listen(PORT, () => {
      console.log(`🚀 Backend Server running on port ${PORT}`);
      
      // Start Event Indexer
      startIndexer();
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err);
  });
