// ─── QR Code SVG Generator ───────────────────────────
// Generates a deterministic QR-like pattern from a text string.
import { C } from '../constants';

export default function QRCode({ text, size = 160 }) {
  const n = 17;
  const cellSize = size / n;

  // Simple hash function
  const hash = (str) =>
    Math.abs(str.split('').reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 0));
  const base = hash(text);

  // Determine if a cell should be dark
  const isCorner = (r, c) => {
    const inTL = r < 7 && c < 7;
    const inTR = r < 7 && c >= n - 7;
    const inBL = r >= n - 7 && c < 7;
    if (inTL || inTR || inBL) {
      const lr = inTL ? r : inTR ? r : r - (n - 7);
      const lc = inTL ? c : inTR ? c - (n - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }
    return null;
  };

  const cells = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const corner = isCorner(r, c);
      let dark;
      if (corner !== null) {
        dark = corner;
      } else if (r === 7 || c === 7 || r === n - 8 || c === n - 8) {
        dark = false; // separator row/col
      } else {
        dark = !!((base ^ (r * 17 + c) * 2654435761) & 1);
      }

      if (dark) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c * cellSize}
            y={r * cellSize}
            width={cellSize - 0.5}
            height={cellSize - 0.5}
            fill="#1E293B"
          />
        );
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: 'block', borderRadius: 8 }}
    >
      <rect width={size} height={size} fill="white" />
      {cells}
      {/* Center logo overlay */}
      <rect
        x={size / 2 - 14}
        y={size / 2 - 14}
        width={28}
        height={28}
        rx={6}
        fill={C.primary}
      />
      <text
        x={size / 2}
        y={size / 2 + 5}
        textAnchor="middle"
        fill="white"
        fontSize={12}
        fontWeight="bold"
      >
        ✓
      </text>
    </svg>
  );
}
