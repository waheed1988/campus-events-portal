// ─── Reusable Form Field ─────────────────────────────
export default function Field({ icon, type = 'text', placeholder, value, onChange, rightIcon }) {
  return (
    <div className="field">
      {icon && <span style={{ flexShrink: 0, display: 'flex' }}>{icon}</span>}
      {type === 'textarea' ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      ) : type === 'select' ? (
        <select value={value} onChange={e => onChange(e.target.value)}>
          {placeholder}
        </select>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      )}
      {rightIcon && <span style={{ flexShrink: 0, display: 'flex' }}>{rightIcon}</span>}
    </div>
  );
}
