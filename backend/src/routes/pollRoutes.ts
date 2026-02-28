import { Router } from 'express';
import { getPollHistory } from '../controllers/PollController';

const router = Router();
router.get('/history', getPollHistory);

export default router;