// ─── Main Application Controller ─────────────────────
// Manages global state and routes between Login, Student, and Admin views.

import { useState } from 'react';
import { DEFAULT_EVENTS, DEFAULT_REGISTRATIONS } from './data/events';
import Toast from './components/Toast';
import LoginScreen from './screens/LoginScreen';
import StudentApp from './screens/student/StudentApp';
import AdminApp from './screens/admin/AdminApp';

export default function App() {
  // ── Global State ──
  const [user,    setUser]    = useState(null);
  const [events,  setEvents]  = useState(DEFAULT_EVENTS);
  const [allRegs, setAllRegs] = useState(DEFAULT_REGISTRATIONS);
  const [likes,   setLikes]   = useState(new Set());
  const [toast,   setToast]   = useState(null);

  // ── Helpers ──
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  };

  const doRegister = (eventId) => {
    if (allRegs.some(r => r.userId === 'u_me' && r.eventId === eventId)) return;
    setAllRegs(prev => [...prev, {
      id:        prev.length + 1,
      userId:    'u_me',
      userName:  user.name,
      studentId: user.studentId || 'MC00000',
      eventId,
      date:      'Today',
    }]);
    setEvents(prev =>
      prev.map(e => e.id === eventId ? { ...e, seats: e.seats + 1 } : e)
    );
  };

  const doLike = (eventId) => {
    setLikes(prev => {
      const next = new Set(prev);
      next.has(eventId) ? next.delete(eventId) : next.add(eventId);
      return next;
    });
  };

  const studentRegs = new Set(allRegs.filter(r => r.userId === 'u_me').map(r => r.eventId));

  // ── Routing ──
  if (!user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {toast && <Toast message={toast.message} type={toast.type} />}
        <LoginScreen onLogin={setUser} />
      </div>
    );
  }

  if (user.role === 'admin') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {toast && <Toast message={toast.message} type={toast.type} />}
        <AdminApp
          user={user}
          events={events}
          setEvents={setEvents}
          allRegs={allRegs}
          setAllRegs={setAllRegs}
          onLogout={() => setUser(null)}
          notify={notify}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {toast && <Toast message={toast.message} type={toast.type} />}
      <StudentApp
        user={user}
        events={events}
        studentRegs={studentRegs}
        allRegs={allRegs}
        doRegister={doRegister}
        likes={likes}
        doLike={doLike}
        onLogout={() => setUser(null)}
        notify={notify}
      />
    </div>
  );
}
