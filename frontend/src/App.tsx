import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { RoleSelection } from './pages/RoleSelection';
import { StudentJoin } from './pages/StudentJoin';
import { StudentPollView } from './pages/StudentPollView';
import { TeacherCreatePoll } from './pages/TeacherCreatePoll';
import { TeacherLiveDashboard } from './pages/TeacherLiveDashboard';
import { PollHistory } from './pages/PollHistory';
import { KickedOut } from './pages/KickedOut';

export const App = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <BrowserRouter>
      {/* Offline Banner */}
      {isOffline && (
        <div className="fixed top-0 left-0 w-full bg-red-500 text-white text-center py-2 text-sm font-bold z-[100] animate-pulse shadow-md">
          ⚠️ Connection lost. Reconnecting to live session...
        </div>
      )}

      {/* Global Toast Container */}
      <Toaster position="top-center" reverseOrder={false} />
      
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<RoleSelection />} />

        {/* Student Flow */}
        <Route path="/student/join" element={<StudentJoin />} />
        <Route path="/student/poll" element={<StudentPollView />} />

        {/* Teacher Flow */}
        <Route path="/teacher/create" element={<TeacherCreatePoll />} />
        <Route path="/teacher/dashboard" element={<TeacherLiveDashboard />} />
        <Route path="/teacher/history" element={<PollHistory />} />
        <Route path="/kicked" element={<KickedOut />} />

        {/* Catch-all redirect to landing */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;