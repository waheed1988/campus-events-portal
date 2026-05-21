// ─── Toast Notification ──────────────────────────────
export default function Toast({ message, type = 'success' }) {
  const bg = type === 'error' ? '#EF4444' : '#059669';
  return (
    <div className="toast" style={{ background: bg }}>
      {message}
    </div>
  );
}
