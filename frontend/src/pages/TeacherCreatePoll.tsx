import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';

interface Option {
  id: number;
  text: string;
}

export const TeacherCreatePoll = () => {
  const { socket } = useSocket(); // Access the live socket
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [duration, setDuration] = useState(60);
  const [options, setOptions] = useState<Option[]>([
    { id: 1, text: '' },
    { id: 2, text: '' },
  ]);

  const handleAddOption = () => {
    if (options.length >= 5) return;
    setOptions([...options, { id: options.length + 1, text: '' }]);
  };

  const handleOptionChange = (id: number, text: string) => {
    setOptions(options.map(opt => opt.id === id ? { ...opt, text } : opt));
  };

  const handleAskQuestion = () => {
    if (!socket || !question.trim()) return;

    const pollData = {
      question,
      options: options.map(o => o.text),
      duration
    };

    // Emit event to PollSocketHandler.ts
    socket.emit('create_poll', pollData);
    
    // Navigate to live dashboard to view real-time results
    navigate('/teacher/dashboard');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-6">
      <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
        <span>✨</span><span>Intervue Poll</span>
      </div>

      <div className="w-full max-w-3xl mb-10 text-left md:text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-dark mb-4 tracking-tight">
          Let's <span className="font-extrabold">Get Started</span>
        </h1>
        <p className="text-gray-medium text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          you'll have the ability to create and manage polls, ask questions, and monitor your students' responses in real-time.
        </p>
      </div>

      <div className="w-full max-w-3xl">
        <div className="flex justify-between items-end mb-2">
          <label className="block text-sm font-bold text-gray-dark">Enter your question</label>
          <select 
            value={duration} 
            onChange={(e) => setDuration(Number(e.target.value))}
            className="bg-gray-light text-gray-dark text-sm font-medium py-1.5 px-4 rounded-md outline-none cursor-pointer"
          >
            <option value={30}>30 seconds</option>
            <option value={60}>60 seconds</option>
            <option value={90}>90 seconds</option>
          </select>
        </div>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. Which planet is known as the Red Planet?"
          className="w-full h-32 p-4 bg-gray-light border border-transparent rounded-lg focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 outline-none text-gray-dark resize-none mb-8"
          maxLength={100}
        />

        <div className="space-y-3 mb-6">
          {options.map((opt, index) => (
            <div key={opt.id} className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-primary-400 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {index + 1}
              </div>
              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={opt.text}
                onChange={(e) => handleOptionChange(opt.id, e.target.value)}
                className="w-full px-4 py-3 bg-gray-light border border-transparent rounded-lg focus:bg-white focus:border-primary-400 outline-none text-gray-dark"
              />
            </div>
          ))}
        </div>

        <button onClick={handleAddOption} className="text-primary-500 text-sm font-semibold hover:underline">+ Add More option</button>
      </div>

      <div className="w-full border-t border-gray-200 mt-12 pt-6 flex justify-end max-w-5xl">
        <button
          onClick={handleAskQuestion}
          disabled={!question.trim() || options.some(o => !o.text.trim())}
          className="px-10 py-3 rounded-full text-white font-semibold bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 transition-all shadow-md"
        >
          Ask Question
        </button>
      </div>
    </div>
  );
};