import mongoose, { Document, Schema } from 'mongoose';

export interface IVote extends Document {
  pollId: mongoose.Types.ObjectId; studentId: string; selectedOption: string;
}

const VoteSchema = new Schema({
  pollId: { type: Schema.Types.ObjectId, ref: 'Poll', required: true },
  studentId: { type: String, required: true },
  selectedOption: { type: String, required: true }
}, { timestamps: true });

VoteSchema.index({ pollId: 1, studentId: 1 }, { unique: true });
export default mongoose.model<IVote>('Vote', VoteSchema);