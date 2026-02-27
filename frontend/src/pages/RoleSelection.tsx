import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState<'teacher' | 'student' | null>(null);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (selectedRole === 'teacher') {
      // Save role for state recovery (The "Resilience" factor)
      localStorage.setItem('role', 'teacher');
      navigate('/teacher/create'); // Take teacher to create poll
    } else if (selectedRole === 'student') {
      localStorage.setItem('role', 'student');
      navigate('/student/join'); // Take student to enter their name
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      {/* Top Badge */}
      <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-12 shadow-sm">
        <span>✨</span>
        <span>Intervue Poll</span>
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-gray-dark text-center mb-10 tracking-tight">
        Welcome to the <span className="font-extrabold text-primary-600">Live Polling</span> System
      </h1>

      <p className="text-gray-medium text-center mb-12 text-lg">Please select your role to continue</p>

      <div className="flex flex-col md:flex-row gap-8 mb-16 w-full max-w-2xl">
        {/* Teacher Option */}
        <div 
          onClick={() => setSelectedRole('teacher')}
          className={`flex-1 p-8 border-2 rounded-2xl cursor-pointer transition-all duration-200 transform hover:scale-105 ${
            selectedRole === 'teacher' ? 'border-primary-500 bg-primary-50 shadow-md' : 'border-gray-100 hover:border-primary-300'
          }`}
        >
          <div className="text-4xl mb-4">👨‍🏫</div>
          <h2 className="text-xl font-bold text-gray-dark mb-2">I'm a Teacher</h2>
          <p className="text-sm text-gray-medium leading-relaxed">Create polls and analyze live student results.</p>
        </div>

        {/* Student Option */}
        <div 
          onClick={() => setSelectedRole('student')}
          className={`flex-1 p-8 border-2 rounded-2xl cursor-pointer transition-all duration-200 transform hover:scale-105 ${
            selectedRole === 'student' ? 'border-primary-500 bg-primary-50 shadow-md' : 'border-gray-100 hover:border-primary-300'
          }`}
        >
          <div className="text-4xl mb-4">🎓</div>
          <h2 className="text-xl font-bold text-gray-dark mb-2">I'm a Student</h2>
          <p className="text-sm text-gray-medium leading-relaxed">Join live sessions and cast your votes instantly.</p>
        </div>
      </div>

      <button
        onClick={handleContinue}
        disabled={!selectedRole}
        className={`px-16 py-4 rounded-full text-white font-bold text-lg shadow-lg transition-all duration-300 ${
          selectedRole 
            ? 'bg-primary-500 hover:bg-primary-600 hover:-translate-y-1 active:scale-95' 
            : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        Continue
      </button>
    </div>
  );
};