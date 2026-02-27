import { Server, Socket } from 'socket.io';
import { PollService } from '../services/PollService';

const participants = new Map<string, { name: string; role: string }>();

export const setupPollSockets = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    
    // Updated helper to send ID, Name, and Role
    const broadcastParticipants = () => {
      const list = Array.from(participants.entries()).map(([id, p]) => ({
        id,
        name: p.name,
        role: p.role
      }));
      io.emit('update_participants', list);
    };

    socket.on('join_session', async (data: { role: string; studentId?: string; name?: string }) => {
      try {
        // Save the actual name sent from the frontend
        participants.set(socket.id, { 
          name: data.name || (data.role === 'teacher' ? 'Teacher' : 'Guest'), 
          role: data.role 
        });
        
        const activePoll = await PollService.getActivePoll();
        let hasVoted = false;
        if (activePoll && data.role === 'student' && data.studentId) {
          hasVoted = await PollService.hasStudentVoted(activePoll._id.toString(), data.studentId);
        }

        socket.emit('session_restored', { activePoll, hasVoted });
        broadcastParticipants();
      } catch (err) { console.error(err); }
    });

    // --- NEW: KICK USER LOGIC ---
    socket.on('kick_user', (socketIdToKick: string) => {
      const targetSocket = io.sockets.sockets.get(socketIdToKick);
      if (targetSocket) {
        targetSocket.emit('kicked'); // Tell the student they are kicked
        targetSocket.disconnect(true); // Forcefully close their connection
      }
    });

    socket.on('create_poll', async (data) => {
      try {
        const newPoll = await PollService.createPoll(data.question, data.options, data.duration);
        io.emit('poll_started', newPoll);
        setTimeout(() => {
          io.emit('poll_ended', { pollId: newPoll._id });
        }, data.duration * 1000);
      } catch (err) { console.error(err); }
    });



    socket.on('submit_vote', async (data) => {
      try {
        const updatedPoll = await PollService.submitVote(data.pollId, data.studentId, data.optionId);
        io.emit('poll_updated', updatedPoll);
      } catch (err) { console.error(err); }
    });

    socket.on('get_poll_history', async () => {
      try {
        const history = await PollService.getPollHistory();
        socket.emit('poll_history_data', history);
      } catch (err) {
        console.error("History Fetch Error:", err);
      }
    });

    socket.on('send_message', (data: { user: string, text: string }) => {
      io.emit('new_message', {
        user: data.user,
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    });

    socket.on('disconnect', () => {
      participants.delete(socket.id);
      broadcastParticipants();
    });
  });
};