// ─── Mini Bar Chart (Admin Dashboard) ────────────────
import { C } from '../constants';

export default function BarChart({ data, color = C.primary }) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80 }}>
      {data.map(item => (
        <div
          key={item.day}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
        >
          <div
            style={{
              width: '100%',
              height: Math.round((item.value / maxValue) * 60) + 'px',
              background: color,
              borderRadius: '3px 3px 0 0',
              minHeight: 4,
            }}
          />
          <span style={{ fontSize: 9, color: C.gray }}>{item.day.slice(0, 3)}</span>
        </div>
      ))}
    </div>
  );
}
