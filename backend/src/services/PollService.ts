import Poll, { IPoll } from '../models/Poll';
import Vote from '../models/Vote';

export class PollService {
  static async createPoll(question: string, options: string[], duration: number): Promise<IPoll> {
    const activePoll = await this.getActivePoll();
    if (activePoll) throw new Error('An active poll already exists.');

    const formattedOptions = options.map(opt => ({ text: opt, votes: 0 }));
    const startedAt = new Date();
    const expiresAt = new Date(startedAt.getTime() + duration * 1000);

    const newPoll = new Poll({ question, options: formattedOptions, duration, status: 'ACTIVE', startedAt, expiresAt });
    return await newPoll.save();
  }

  static async getActivePoll(): Promise<IPoll | null> {
    const poll = await Poll.findOne({ status: 'ACTIVE' });
    if (!poll) return null;
    
    // Auto-complete if expired
    if (poll.expiresAt && new Date() > poll.expiresAt) {
      poll.status = 'COMPLETED'; 
      await poll.save(); 
      return null;
    }
    return poll;
  }

  static async submitVote(pollId: string, studentId: string, optionId: string): Promise<IPoll> {
    const poll = await Poll.findById(pollId);
    if (!poll || poll.status !== 'ACTIVE') throw new Error('Poll is not active.');
    
    // Check expiration before allowing vote
    if (poll.expiresAt && new Date() > poll.expiresAt) {
      poll.status = 'COMPLETED'; 
      await poll.save(); 
      throw new Error('Time has expired.');
    }

    try {
      await Vote.create({ pollId, studentId, selectedOption: optionId });
    } catch (error: any) {
      if (error.code === 11000) throw new Error('You have already voted.');
      throw error;
    }

    const updatedPoll = await Poll.findOneAndUpdate(
      { _id: pollId, "options._id": optionId },
      { $inc: { "options.$.votes": 1 } },
      { new: true }
    );
    if (!updatedPoll) throw new Error('Failed to update counts.');
    return updatedPoll;
  }

  static async hasStudentVoted(pollId: string, studentId: string): Promise<boolean> {
    const vote = await Vote.findOne({ pollId, studentId });
    return !!vote;
  }

  // Merged and corrected history function
  static async getPollHistory(): Promise<IPoll[]> {
    try {
      // Find only completed polls, sorted by newest first
      return await Poll.find({ status: 'COMPLETED' }).sort({ createdAt: -1 }); 
    } catch (error) {
      console.error("Error fetching history:", error);
      return [];
    }
  }
}