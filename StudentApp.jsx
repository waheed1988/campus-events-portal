// ─── Login Screen ────────────────────────────────────
import { useState } from 'react';
import { C, DEMO_ACCOUNTS } from '../constants';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from '../components/Icons';

export default function LoginScreen({ onLogin }) {
  const [role, setRole]       = useState('student');
  const [email, setEmail]     = useState('');
  const [password, setPass]   = useState('');
  const [showPass, setShowP]  = useState(false);
  const [error, setError]     = useState('');

  const handleLogin = () => {
    const account = DEMO_ACCOUNTS[role];
    if (email === account.email && password === account.password) {
      onLogin(account);
    } else {
      setError('Invalid credentials. Check the demo accounts below.');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div
      className="phone"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        background: '#F8F7FF',
        border: 'none',
      }}
    >
      {error && (
        <div className="toast" style={{ background: '#EF4444' }}>{error}</div>
      )}

      {/* ── Logo & Branding ── */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{
          width: 80, height: 80,
          background: '#fff', borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px',
          border: `2px solid ${C.primaryLight}`,
        }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <rect x="3" y="9" width="38" height="32" rx="7" fill={C.primaryLight} stroke={C.primary} strokeWidth="2.5"/>
            <rect x="3" y="9" width="38" height="12" rx="7" fill={C.primary}/>
            <line x1="13" y1="5" x2="13" y2="14" stroke={C.primary} strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="31" y1="5" x2="31" y2="14" stroke={C.primary} strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M22 21l1.9 3.9 4.3.6-3.1 3 .73 4.3L22 30.7l-3.82 2.1.73-4.3-3.1-3 4.3-.6z" fill={C.primary}/>
          </svg>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: C.primary, marginBottom: 4 }}>
          Campus Events Portal
        </h1>
        <p style={{ fontSize: 13, color: C.gray, letterSpacing: 0.5 }}>
          Middle East College · MEC
        </p>
      </div>

      {/* ── Role Selector ── */}
      <div style={{
        display: 'flex', background: '#fff', borderRadius: 14,
        padding: 4, marginBottom: 20, width: '100%',
        border: `1px solid ${C.border}`,
      }}>
        {['student', 'admin'].map(r => (
          <button
            key={r}
            onClick={() => setRole(r)}
            style={{
              flex: 1, padding: '9px',
              background: role === r ? C.primary : 'transparent',
              color: role === r ? '#fff' : C.gray,
              border: 'none', borderRadius: 11,
              fontSize: 13, fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            {r === 'student' ? '👨‍🎓 Student' : '🛡️ Admin'}
          </button>
        ))}
      </div>

      {/* ── Login Form ── */}
      <div style={{
        width: '100%', background: '#fff',
        borderRadius: 22, padding: '24px 20px',
        border: `1px solid ${C.border}`,
      }}>
        {/* Email Field */}
        <div className="field">
          <MailIcon />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {/* Password Field */}
        <div className="field">
          <LockIcon />
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
          <button
            onClick={() => setShowP(!showPass)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 0 }}
          >
            {showPass ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>

        {/* Login Button */}
        <button className="btn-primary" onClick={handleLogin}>
          Login →
        </button>

        {/* Demo Credentials Hint */}
        <div style={{
          marginTop: 16, padding: '12px 14px',
          background: '#F8F7FF', borderRadius: 10,
          border: `1px dashed ${C.border}`,
        }}>
          <p style={{ fontSize: 11, color: C.gray, marginBottom: 5, fontWeight: 600 }}>
            Demo Accounts:
          </p>
          <p style={{ fontSize: 11, color: C.gray, marginBottom: 2 }}>
            👨‍🎓 student@mec.edu.om / student123
          </p>
          <p style={{ fontSize: 11, color: C.gray }}>
            🛡️ admin@mec.edu.om / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
