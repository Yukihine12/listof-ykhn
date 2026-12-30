import { Router } from 'express';
import { getApps } from '../services/markdown.service.js';

const router = Router();
router.get('/', async (req, res) => res.json(await getApps()));
router.get('/:id', async (req, res) => {
  const app = (await getApps()).find((a) => a.id === req.params.id);
  if (!app) return res.status(404).json({ error: 'Application not found' });
  res.json(app);
});
export default router;
