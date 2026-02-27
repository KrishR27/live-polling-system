import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const StudentJoin = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleJoin = () => {
    if (name.trim()) {
      // Save identity for State Recovery ("Resilience" factor)
      localStorage.setItem('role', 'student');
      localStorage.setItem('studentName', name.trim());
      
      // Generate a unique ID if one doesn't exist
      if (!localStorage.getItem('studentId')) {
        localStorage.setItem('studentId', `std_${Math.random().toString(36).substr(2, 9)}`);
      }
      
      navigate('/student/poll');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
        <span>✨</span>
        <span>Intervue Poll</span>
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-gray-dark text-center mb-4 tracking-tight">
        Let's <span className="font-extrabold">Get Started</span>
      </h1>

      <p className="text-gray-medium text-center max-w-xl mb-10 text-sm md:text-base leading-relaxed">
        If you're a student, you'll be able to <span className="font-bold text-gray-dark">submit your answers</span>, participate in live polls, and see how your responses compare with your classmates.
      </p>

      <div className="w-full max-w-md flex flex-col items-center">
        <div className="w-full mb-8">
          <label className="block text-sm font-semibold text-gray-dark mb-2 text-left">
            Enter your Name
          </label>
          <input
            type="text"
            placeholder="Rahul Bajaj"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3.5 bg-gray-light border border-transparent rounded-lg focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 outline-none text-gray-dark placeholder-gray-400 transition-all"
          />
        </div>

        <button
          onClick={handleJoin} // Corrected function name
          disabled={!name.trim()}
          className={`px-12 py-3 rounded-full text-white font-semibold transition-all duration-200 ${
            name.trim()
              ? 'bg-primary-500 hover:bg-primary-600 shadow-md transform hover:-translate-y-0.5'
              : 'bg-primary-400/50 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};