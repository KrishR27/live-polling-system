import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import { ChatPopover } from '../components/ChatPopover';

export const TeacherLiveDashboard = () => {
  const { activePoll, socket } = useSocket();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const navigate = useNavigate();

  // Show loading state while waiting for socket broadcast
  if (!activePoll) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white">
        <div className="w-14 h-14 border-4 border-gray-100 border-t-primary-600 rounded-full animate-spin mb-8"></div>
        <h2 className="text-2xl font-bold text-gray-dark mb-2">Initializing Live Session...</h2>
        <p className="text-gray-medium mb-10">Waiting for poll data from the server.</p>
        <button onClick={() => navigate('/teacher/create')} className="bg-primary-500/10 text-primary-600 px-8 py-3 rounded-full font-bold hover:bg-primary-500/20 transition-all">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-6 relative">
      <div className="w-full max-w-4xl flex justify-between items-start mb-12">
        <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium w-fit shadow-sm">
          <span>✨</span><span>Intervue Poll</span>
        </div>
        <button onClick={() => navigate('/teacher/history')} className="flex items-center gap-2 bg-primary-500/10 text-primary-600 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-primary-500/20 transition-all">
          View Poll history
        </button>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-3xl min-h-[60vh]">
        <div className="w-full">
          <h2 className="text-xl font-bold text-gray-dark mb-4 px-2">Question</h2>
          <div className="w-full border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-10">
            {/* EXACT FIGMA GRADIENT */}
            <div className="bg-gradient-to-b from-[#343434] to-[#6E6E6E] p-5">
              <h3 className="text-white font-semibold text-base">{activePoll.question}</h3>
            </div>
            <div className="p-5 space-y-4 bg-white">
              {activePoll.options.map((opt: any, index: number) => {
                const totalVotes = activePoll.options.reduce((sum: number, o: any) => sum + (o.votes || 0), 0);
                const percentage = totalVotes > 0 ? Math.round(((opt.votes || 0) / totalVotes) * 100) : 0;
                
                return (
                  <div key={opt._id} className="relative w-full border border-gray-100 rounded-lg overflow-hidden h-[54px] flex items-center">
                    <div className="absolute top-0 left-0 h-full bg-primary-500 transition-all duration-1000 z-0" style={{ width: `${percentage}%` }}></div>
                    <div className="relative z-10 w-full flex justify-between items-center px-4">
                      <div className="flex items-center gap-4">
                        <div className="w-7 h-7 rounded-full bg-primary-500 text-white flex items-center justify-center text-xs font-bold">{index + 1}</div>
                        <span className={`font-bold text-sm ${percentage > 50 ? 'text-white' : 'text-gray-dark'}`}>{opt.text}</span>
                      </div>
                      <span className={`font-bold text-sm ${percentage > 50 ? 'text-white' : 'text-gray-dark'}`}>{percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-center">
            <button onClick={() => navigate('/teacher/create')} className="flex items-center gap-2 bg-primary-500 text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-primary-600 transition-all">
              <span className="text-xl">+</span>Ask a new question
            </button>
          </div>
        </div>
      </div>

      <button onClick={() => setIsChatOpen(!isChatOpen)} className="fixed bottom-8 right-8 w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-lg z-50 transition-transform active:scale-95">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
      </button>
      <ChatPopover isOpen={isChatOpen} role="teacher" socket={socket} />
    </div>
  );
};