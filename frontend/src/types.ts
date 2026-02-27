export interface IOption {
  _id: string;
  text: string;
  votes: number;
}

export interface IPoll {
  _id: string;
  question: string;
  options: IOption[];
  duration: number;
  status: string;
  startedAt: string;
  expiresAt: string;
}

export interface IParticipant {
  id: string;
  name: string;
  role: 'teacher' | 'student';
}

export interface IMessage {
  user: string;
  text: string;
  timestamp?: string;
}