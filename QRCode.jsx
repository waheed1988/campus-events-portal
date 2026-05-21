// ─── Bottom Navigation Bar ───────────────────────────
import { C } from '../constants';

export default function BottomNav({ items, activeTab, onTabChange }) {
  return (
    <div className="bottom-nav">
      {items.map(({ key, Icon, label }) => (
        <button
          key={key}
          className="nav-btn"
          onClick={() => onTabChange(key)}
        >
          <Icon active={activeTab === key} />
          <span style={{
            fontSize: 10,
            color: activeTab === key ? C.primary : C.gray,
            fontWeight: activeTab === key ? 700 : 400,
            fontFamily: 'inherit',
          }}>
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
