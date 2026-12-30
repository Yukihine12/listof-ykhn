import 'dotenv/config';

import express from 'express';
import router from './routes/apps.routes.js';

const app = express();

app.disable('x-powered-by');

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/apps', router);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.code === 'ENOENT') {
    return res.status(503).json({
      error: 'Application list is unavailable'
    });
  }

  res.status(error.status || 500).json({
    error: 'Request failed'
  });
});

const PORT = process.env.PORT || 1812;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API ready on port ${PORT}`);
});