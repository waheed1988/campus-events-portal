// ─── Color Palette ───────────────────────────────────
export const C = {
  primary:      '#5B21B6',   // Deep purple
  primaryLight: '#EDE9FE',   // Light purple bg
  primaryMid:   '#7C3AED',   // Medium purple
  adminDark:    '#1E1B4B',   // Very dark purple (admin header)
  text:         '#1E293B',   // Main text
  gray:         '#64748B',   // Secondary text
  border:       '#E2E8F0',   // Borders
  white:        '#FFFFFF',
  bg:           '#F8F7FF',   // Page background
};

// ─── Event Categories ─────────────────────────────────
export const CATEGORIES = ['All', 'Technology', 'Career', 'Sports', 'Cultural'];

export const CAT_STYLES = {
  Technology: { color: '#7C3AED', bg: '#EDE9FE' },
  Career:     { color: '#059669', bg: '#D1FAE5' },
  Sports:     { color: '#D97706', bg: '#FEF3C7' },
  Cultural:   { color: '#DB2777', bg: '#FCE7F3' },
};

// ─── Admin Chart Data ─────────────────────────────────
export const WEEK_DATA = [
  { day: 'Mon', value: 25 },
  { day: 'Tue', value: 42 },
  { day: 'Wed', value: 35 },
  { day: 'Thu', value: 58 },
  { day: 'Fri', value: 30 },
  { day: 'Sat', value: 15 },
  { day: 'Sun', value: 20 },
];

// ─── Demo Credentials ─────────────────────────────────
export const DEMO_ACCOUNTS = {
  student: {
    email: 'student@mec.edu.om',
    password: 'student123',
    name: 'Ahmed Al-Rashidi',
    studentId: 'MC21001',
    role: 'student',
  },
  admin: {
    email: 'admin@mec.edu.om',
    password: 'admin123',
    name: 'Dr. Mohammed Al-Kindi',
    role: 'admin',
  },
};
