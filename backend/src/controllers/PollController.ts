import { Request, Response } from 'express';
import { PollService } from '../services/PollService';

export const getPollHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const history = await PollService.getPollHistory();
    res.status(200).json({ success: true, data: history });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch history' });
  }
};