import express from 'express';
import cors from 'cors';
import { analyzeHandler, generateReportHandler } from './routes/analyze';
import { qaHandler } from './routes/qa';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 8082;

// 中間件
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-production-domain.com'] 
    : ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 靜態檔案服務
app.use('/logs', express.static(path.join(__dirname, 'logs')));

// API 路由
app.post('/api/analyze', analyzeHandler);
app.post('/api/generate-report', generateReportHandler);
app.post('/api/qa', qaHandler);

// 健康檢查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 錯誤處理中間件
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    code: 'INTERNAL_ERROR', 
    message: 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
