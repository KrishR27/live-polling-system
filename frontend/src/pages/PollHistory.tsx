import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import type { IPoll } from '../types';

export const PollHistory = () => {
  const { socket } = useSocket();
  const [history, setHistory] = useState<IPoll[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!socket) return;

    socket.emit('get_poll_history');

    socket.on('poll_history_data', (data: IPoll[]) => {
      setHistory(data);
      setIsLoading(false);
    });

    return () => {
      socket.off('poll_history_data');
    };
  }, [socket]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-4xl flex justify-between items-center mb-10">
        <div className="flex items-center gap-2 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-sm">
          <span>✨</span><span>Intervue Poll History</span>
        </div>
        <button 
          onClick={() => navigate('/teacher/dashboard')} 
          className="bg-white border border-gray-200 text-gray-dark px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-100 transition-all shadow-sm"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-dark mb-8">Past Sessions</h1>

        {isLoading ? (
          <div className="space-y-6">
            {/* Advanced Skeleton Loaders */}
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-pulse">
                <div className="bg-gray-200 h-16 w-full"></div>
                <div className="p-5 space-y-4">
                  <div className="h-10 bg-gray-100 rounded-lg w-full"></div>
                  <div className="h-10 bg-gray-100 rounded-lg w-full"></div>
                </div>
              </div>
            ))}
          </div>
        ) : history.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-xl font-bold text-gray-dark mb-2">No past polls found</h2>
            <p className="text-gray-medium">Your completed polls will appear here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {history.map((poll) => {
              const totalVotes = poll.options.reduce((sum: number, o: any) => sum + (o.votes || 0), 0);

              return (
                <div key={poll._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-b from-[#343434] to-[#6E6E6E] p-5 flex justify-between items-center">
                    <h3 className="text-white font-semibold text-lg">{poll.question}</h3>
                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {totalVotes} Total Votes
                    </span>
                  </div>
                  <div className="p-5 space-y-3">
                    {poll.options.map((opt, index) => {
                      const percentage = totalVotes > 0 ? Math.round(((opt.votes || 0) / totalVotes) * 100) : 0;
                      
                      return (
                        <div key={opt._id} className="relative w-full border border-gray-100 rounded-lg overflow-hidden h-[45px] flex items-center">
                          <div className="absolute top-0 left-0 h-full bg-primary-50 transition-all duration-1000 z-0" style={{ width: `${percentage}%` }}></div>
                          <div className="relative z-10 w-full flex justify-between items-center px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                              <span className="font-bold text-sm text-gray-dark">{opt.text}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-xs font-medium text-gray-500">{opt.votes} votes</span>
                              <span className="font-bold text-sm text-primary-600 w-8 text-right">{percentage}%</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};