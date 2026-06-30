import { Router } from 'express';
import { getStatus } from '../services/getStatus.js';

export const statusRouter = Router();

statusRouter.get('/status', async (req, res) => {
  try {
    const status = await getStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve status' });
  }
});