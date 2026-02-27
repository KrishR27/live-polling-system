import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import { ChatPopover } from '../components/ChatPopover';
import type { IOption } from '../types';

export const StudentPollView = () => {
  const navigate = useNavigate();

  // 1. ROUTE GUARD: Prevent direct URL access without a valid name
  useEffect(() => {
    const studentName = localStorage.getItem('studentName');
    if (!studentName) {
      navigate('/student/join');
    }
  }, [navigate]);

  const { socket, activePoll, hasVoted, setHasVoted } = useSocket();
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isPollEnded, setIsPollEnded] = useState(false);

  // --- TIMER LOGIC ---
  useEffect(() => {
    if (!activePoll || !activePoll.expiresAt) return;

    const updateTimer = () => {
      const expires = new Date(activePoll.expiresAt).getTime();
      const now = Date.now();
      const remaining = Math.max(0, Math.floor((expires - now) / 1000));
      
      setTimeLeft(remaining);
      setIsPollEnded(remaining <= 0);
    };

    updateTimer(); 
    const timer = setInterval(updateTimer, 1000); 

    return () => clearInterval(timer);
  }, [activePoll?._id]); 

  // Listen for the backend forcefully ending the poll early
  useEffect(() => {
    if (!socket) return;
    socket.on('poll_ended', () => setIsPollEnded(true));
    return () => { socket.off('poll_ended'); };
  }, [socket]);

  const handleSubmit = () => {
    if (selectedOptionId && activePoll && socket && !isPollEnded) {
      // correctly using localStorage
      const studentId = localStorage.getItem('studentId'); 
      socket.emit('submit_vote', { pollId: activePoll._id, studentId, optionId: selectedOptionId });
      setHasVoted(true);
    }
  };

  // --- WAITING VIEW (Now includes Chat!) ---
  if (!activePoll) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white relative">
        <div className="w-14 h-14 border-4 border-gray-100 border-t-primary-600 rounded-full animate-spin mb-8"></div>
        <h2 className="text-2xl font-bold text-gray-dark">Wait for the teacher to ask questions..</h2>
        
        {/* Chat button now accessible while waiting */}
        <button onClick={() => setIsChatOpen(!isChatOpen)} className="fixed bottom-8 right-8 w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-lg z-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </button>
        <ChatPopover isOpen={isChatOpen} role="student" socket={socket} />
      </div>
    );
  }

  // --- ACTIVE POLL VIEW ---
  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-6 relative">
      <div className="flex flex-col justify-center flex-1 w-full max-w-3xl min-h-[70vh]">
        
        {/* Timer Header */}
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-lg font-bold text-gray-dark">Live Poll</h2>
          <div className={`px-4 py-1 rounded-full font-bold text-sm ${timeLeft! < 10 ? 'bg-red-100 text-red-600' : 'bg-primary-50 text-primary-600'}`}>
            {isPollEnded ? 'Poll Ended' : `Time Left: ${timeLeft}s`}
          </div>
        </div>

        <div className="w-full border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-8">
          <div className="bg-gradient-to-b from-[#343434] to-[#6E6E6E] p-5">
            <h3 className="text-white font-semibold text-base">{activePoll.question}</h3>
          </div>
          <div className="p-4 space-y-3 bg-white">
            {/* Replaced 'any' with the proper IOption type */}
            {activePoll.options.map((opt: IOption, index: number) => {
              const totalVotes = activePoll.options.reduce((sum: number, o: IOption) => sum + (o.votes || 0), 0);
              const percentage = totalVotes > 0 ? Math.round(((opt.votes || 0) / totalVotes) * 100) : 0;

              return (
                <div key={opt._id} 
                  onClick={() => !hasVoted && !isPollEnded && setSelectedOptionId(opt._id)}
                  className={`relative w-full border rounded-lg overflow-hidden transition-all duration-200 ${!hasVoted && !isPollEnded ? 'cursor-pointer hover:border-primary-400' : ''} ${selectedOptionId === opt._id ? 'border-primary-500 ring-1' : 'border-gray-200'}`}
                >
                  {(hasVoted || isPollEnded) && <div className="absolute top-0 left-0 h-full bg-primary-50 transition-all duration-1000 z-0" style={{ width: `${percentage}%` }}></div>}
                  <div className="relative z-10 flex items-center justify-between p-3.5">
                    <div className="flex items-center gap-4">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-primary-400 text-white">{index + 1}</div>
                      <span className="font-semibold text-sm text-gray-dark">{opt.text}</span>
                    </div>
                    {(hasVoted || isPollEnded) && <span className="font-bold text-sm text-gray-dark">{percentage}%</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!hasVoted && !isPollEnded ? (
          <div className="flex justify-end pr-2"><button onClick={handleSubmit} disabled={!selectedOptionId} className="px-10 py-2.5 rounded-full text-white font-semibold bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 shadow-md">Submit Vote</button></div>
        ) : (
          <div className="flex justify-center mt-10"><h2 className="text-lg font-bold text-gray-dark">{isPollEnded ? "Final Results are in!" : "Wait for the teacher to ask a new question.."}</h2></div>
        )}
      </div>

      <button onClick={() => setIsChatOpen(!isChatOpen)} className="fixed bottom-8 right-8 w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-lg z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
      </button>
      <ChatPopover isOpen={isChatOpen} role="student" socket={socket} />
    </div>
  );
};