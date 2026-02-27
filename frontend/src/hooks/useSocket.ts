import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import toast from 'react-hot-toast';
import type { IPoll } from '../types';

const SOCKET_SERVER_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5050';

export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const [activePoll, setActivePoll] = useState<IPoll | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    socketRef.current = io(SOCKET_SERVER_URL, { 
      withCredentials: true,
      transports: ['websocket']
    });

    socketRef.current.on('connect', () => {
      // Using sessionStorage so multiple tabs on one machine don't overwrite each other
      const role = localStorage.getItem('role');
      const studentId = localStorage.getItem('studentId');
      const name = localStorage.getItem('studentName') || (role === 'teacher' ? 'Teacher' : 'Guest');
      
      socketRef.current?.emit('join_session', { role, studentId, name });
    });

    // Sleek Toast Notification instead of an ugly browser alert()
    socketRef.current.on('kicked', () => {
      toast.error("You have been removed by the teacher.");
      sessionStorage.clear();
      
      setTimeout(() => {
        window.location.href = '/kicked'; 
      }, 1500);
    });

    socketRef.current.on('poll_started', (poll: IPoll) => {
      setActivePoll(poll);
      setHasVoted(false);
    });

    socketRef.current.on('session_restored', (data: { activePoll: IPoll | null, hasVoted: boolean }) => {
      setActivePoll(data.activePoll);
      setHasVoted(data.hasVoted);
    });

    socketRef.current.on('poll_updated', (poll: IPoll) => setActivePoll(poll));
    
    socketRef.current.on('poll_ended', () => setActivePoll(null));

    return () => { socketRef.current?.disconnect(); };
  }, []);

  return { socket: socketRef.current, activePoll, hasVoted, setHasVoted };
};