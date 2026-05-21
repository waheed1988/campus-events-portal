/* ─── Global Reset ─────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ─── Root ──────────────────────────────── */
body {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: #F4F0FF;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

#root {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ─── Phone Frame ───────────────────────── */
.phone {
  width: 100%;
  max-width: 430px;
  background: #fff;
  border-radius: 28px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1.5px solid #E2E8F0;
  min-height: 680px;
}

/* ─── Scroll Areas ──────────────────────── */
.scroll        { flex: 1; overflow-y: auto; background: #F8F7FF; padding: 16px; }
.scroll-white  { flex: 1; overflow-y: auto; background: #fff;     padding: 16px; }

/* ─── Bottom Navigation ─────────────────── */
.bottom-nav { background: #fff; border-top: 1px solid #F1F5F9; display: flex; padding: 10px 0 22px; }
.nav-btn    { flex: 1; background: none; border: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: inherit; padding: 0; }

/* ─── Form Fields ───────────────────────── */
.field {
  display: flex;
  align-items: center;
  border: 1.5px solid #E2E8F0;
  border-radius: 14px;
  padding: 12px 16px;
  gap: 10px;
  background: #FAFBFF;
  margin-bottom: 14px;
}
.field input,
.field textarea,
.field select {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  font-family: inherit;
  color: #1E293B;
  resize: none;
}
.field textarea { min-height: 60px; }

/* ─── Buttons ───────────────────────────── */
.btn-primary {
  width: 100%;
  padding: 14px;
  background: #5B21B6;
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  letter-spacing: 0.3px;
  transition: background 0.2s;
}
.btn-primary:hover { background: #4C1D95; }

.btn-outline {
  width: 100%;
  padding: 13px;
  background: #fff;
  color: #5B21B6;
  border: 1.5px solid #5B21B6;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  margin-top: 10px;
}

.btn-danger {
  padding: 6px 12px;
  background: none;
  border: 1px solid #FCA5A5;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

/* ─── Cards ─────────────────────────────── */
.event-card {
  background: #fff;
  border-radius: 16px;
  padding: 13px 14px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  border: 1px solid #E2E8F0;
  border-left-width: 4px;
  transition: transform 0.1s;
}
.event-card:active { transform: scale(0.99); }

/* ─── Tags / Badges ─────────────────────── */
.tag {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  display: inline-block;
}

/* ─── Toast ─────────────────────────────── */
.toast {
  position: fixed;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  padding: 11px 20px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  z-index: 9999;
  white-space: nowrap;
  color: #fff;
  pointer-events: none;
  font-family: inherit;
}

/* ─── Admin Stats ───────────────────────── */
.stat-card  { border-radius: 16px; padding: 16px 14px; flex: 1; min-width: 0; }
.stat-row   { display: flex; gap: 8px; margin-bottom: 12px; }
.table-row  { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #F1F5F9; gap: 10px; }

/* ─── Scrollbar ─────────────────────────── */
::-webkit-scrollbar       { width: 4px; }
::-webkit-scrollbar-thumb { background: #C4B8E0; border-radius: 4px; }

/* ─── Focus States ──────────────────────── */
input:focus, button:focus, select:focus { outline: none; }

/* ─── Mobile Full Screen ────────────────── */
@media (max-width: 460px) {
  body { padding: 0; background: #fff; }
  .phone { border-radius: 0; max-width: 100%; border: none; min-height: 100vh; }
}
