import mongoose, { Document, Schema } from 'mongoose';

export interface IOption { text: string; votes: number; }
export interface IPoll extends Document {
  question: string; options: IOption[]; duration: number;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED';
  startedAt?: Date; expiresAt?: Date;
}

const OptionSchema = new Schema({
  text: { type: String, required: true },
  votes: { type: Number, default: 0 }
});

const PollSchema = new Schema({
  question: { type: String, required: true },
  options: [OptionSchema],
  duration: { type: Number, required: true, default: 60 },
  status: { type: String, enum: ['PENDING', 'ACTIVE', 'COMPLETED'], default: 'PENDING' },
  startedAt: { type: Date }, expiresAt: { type: Date }
}, { timestamps: true });

export default mongoose.model<IPoll>('Poll', PollSchema);