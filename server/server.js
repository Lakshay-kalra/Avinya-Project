import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { initDatabase } from './config/db.js';
import { testMysqlConnection } from './config/mysql.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/postRoutes.js';
import clubRoutes from './routes/clubRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import friendRoutes from './routes/friendRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import searchRoutes from './routes/searchRoutes.js';
import knowledgeRoutes from './routes/knowledgeRoutes.js';

const app = express();
const PORT = process.env.PORT || 5050;

// Initialize database
initDatabase();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/friends', friendRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/knowledge', knowledgeRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'UConnect API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Centralized Error Handler
app.use(errorHandler);

const server = app.listen(PORT, '0.0.0.0', async () => {
  console.log(`🚀 AVINIQ Server is running on http://localhost:${PORT}`);
  const mysqlStatus = await testMysqlConnection();
  if (mysqlStatus.connected) {
    console.log(`🗄️  MySQL connected: ${mysqlStatus.database}`);
  } else {
    console.warn(`⚠️  MySQL sync inactive: ${mysqlStatus.reason}`);
  }
});

// Avoid keep-alive race conditions with proxy (Vite / reverse proxy)
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

