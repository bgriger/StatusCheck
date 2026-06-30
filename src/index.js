import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { statusRouter } from './routes/status.js';

const app = express();

app.use(
  cors({
    origin: config.allowedOrigins,
  })
);

app.use(statusRouter);

app.listen(config.port, () => {
  console.log(`Status service listening on port ${config.port}`);
});