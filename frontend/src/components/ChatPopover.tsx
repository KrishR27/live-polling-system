import { useState, useEffect } from 'react';
import { Socket } from 'socket.io-client';
import DOMPurify from 'dompurify';
import type { IMessage, IParticipant } from '../types';

interface ChatPopoverProps {
  isOpen: boolean;
  role: 'teacher' | 'student';
  socket: Socket | null; // Passed as prop to prevent duplicate connections
}

export const ChatPopover = ({ isOpen, role, socket }: ChatPopoverProps) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'participants'>('chat');
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<IMessage[]>([]);
  const [participants, setParticipants] = useState<IParticipant[]>([]);

  useEffect(() => {
    if (!socket) return;
    
    socket.on('new_message', (msg: IMessage) => setChatHistory((prev) => [...prev, msg]));
    socket.on('update_participants', (list: IParticipant[]) => setParticipants(list));
    
    return () => {
      socket.off('new_message');
      socket.off('update_participants');
    };
  }, [socket]);

  const sendMessage = () => {
    if (message.trim() && socket) {
      const user = localStorage.getItem('studentName') || 'Teacher';
      socket.emit('send_message', { user, text: message.trim() });
      setMessage('');
    }
  };

  const handleKick = (participantId: string) => {
    if (socket && role === 'teacher') {
      socket.emit('kick_user', participantId);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-8 w-80 h-[450px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden z-50">
      <div className="flex border-b">
        <button onClick={() => setActiveTab('chat')} className={`flex-1 py-3 font-bold text-sm ${activeTab === 'chat' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-400'}`}>Chat</button>
        <button onClick={() => setActiveTab('participants')} className={`flex-1 py-3 font-bold text-sm ${activeTab === 'participants' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-400'}`}>Participants ({participants.length})</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === 'chat' ? (
          chatHistory.map((msg, i) => {
            // Sanitize text to prevent malicious <script> tag injections
            const cleanText = DOMPurify.sanitize(msg.text);
            
            return (
              <div key={i} className="text-sm break-words">
                <span className="font-bold text-gray-dark">{msg.user}: </span>
                <span className="text-gray-medium" dangerouslySetInnerHTML={{ __html: cleanText }} />
              </div>
            );
          })
        ) : (
          participants.map((p) => (
            <div key={p.id} className="flex items-center justify-between text-sm font-medium text-gray-dark p-2 bg-gray-50 rounded-lg">
              {p.name} {p.role === 'teacher' && '(Host)'}
              
              {role === 'teacher' && p.role !== 'teacher' && (
                <button 
                  onClick={() => handleKick(p.id)}
                  className="text-red-500 hover:text-red-700 text-xs font-bold transition-colors px-2 py-1 rounded hover:bg-red-50"
                >
                  Kick
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {activeTab === 'chat' && (
        <div className="p-3 border-t flex gap-2">
          <input 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()} 
            placeholder="Type a message..." 
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none" 
          />
          <button onClick={sendMessage} className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
          </button>
        </div>
      )}
    </div>
  );
};