/* ===== CHEESIAN ANGEL SANCTUARY THEME & TRANSITION ===== */
#bgCanvas {
  transition: opacity 0.55s ease;
}
body.angel-mode #bgCanvas {
  opacity: 0;
}

#angelBgCanvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transition: opacity 0.65s ease;
}
body.angel-mode #angelBgCanvas {
  opacity: 1;
}

body.angel-mode {
  background-color: #0e132b;
  background-image:
    radial-gradient(ellipse 85% 48% at 50% 0%, rgba(255, 238, 168, 0.28), transparent 68%),
    radial-gradient(ellipse 65% 45% at 15% 25%, rgba(129, 140, 248, 0.22), transparent 70%),
    linear-gradient(180deg, #0d132b 0%, #1d1b40 46%, #31254c 78%, #47313d 100%);
}
body.angel-mode::before {
  opacity: 0;
}

body.angel-mode .navbar {
  background: rgba(14, 18, 42, 0.86);
  border-bottom-color: rgba(255, 228, 148, 0.34);
}
body.angel-mode .brand-pfp {
  border-color: #ffe066;
  box-shadow: 0 0 12px rgba(255, 224, 102, 0.45);
}

/* Glowing Wing Toggle Button Beside "Mike's Fanclub" */
.angel-toggle-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 28px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 224, 102, 0.62);
  background: linear-gradient(135deg, rgba(255, 232, 140, 0.18), rgba(129, 140, 248, 0.22));
  color: #fff3c4;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 0 14px rgba(255, 224, 102, 0.28);
  transition: transform 0.18s ease, box-shadow 0.2s ease, background 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}
.angel-toggle-btn:hover {
  transform: translateY(-1px) scale(1.06);
  box-shadow: 0 0 20px rgba(255, 224, 102, 0.58);
  background: linear-gradient(135deg, rgba(255, 232, 140, 0.32), rgba(129, 140, 248, 0.34));
}
.angel-toggle-btn:active {
  transform: scale(0.95);
}
.angel-toggle-btn svg {
  width: 17px;
  height: 17px;
  display: block;
  filter: drop-shadow(0 0 5px rgba(255, 224, 102, 0.65));
  animation: angelWingPulse 2.8s ease-in-out infinite;
}
.angel-toggle-btn img.angel-btn-art {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}
.angel-toggle-btn.is-active {
  background: linear-gradient(135deg, #ffe066, #ffb703);
  color: #1c1205;
  border-color: #fff8dc;
  box-shadow: 0 0 22px rgba(255, 224, 102, 0.72);
}
.angel-toggle-btn.is-active svg {
  filter: none;
}
@keyframes angelWingPulse {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-1.5px) scale(1.08); }
}

/* Golden Celestial Light-Wash Transition Veil */
.angel-flash-veil {
  position: fixed;
  inset: 0;
  z-index: 120;
  pointer-events: none;
  opacity: 0;
  background:
    radial-gradient(circle at 28% 8%, rgba(255, 252, 232, 0.96) 0%, rgba(255, 224, 118, 0.74) 34%, rgba(129, 140, 248, 0.44) 68%, rgba(14, 19, 43, 0.92) 100%);
  transform: scale(0.86);
  transition: opacity 0.34s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.angel-flash-veil.active {
  opacity: 1;
  transform: scale(1.06);
}
.angel-flash-veil.to-cheese {
  background:
    radial-gradient(circle at 28% 8%, rgba(255, 244, 180, 0.95) 0%, rgba(255, 183, 3, 0.76) 42%, rgba(251, 133, 0, 0.48) 74%, rgba(17, 13, 9, 0.94) 100%);
}

/* Swap Main Content Cleanly */
body.angel-mode main.wrap {
  display: none !important;
}
.angel-wrap {
  display: none;
  position: relative;
  z-index: 2;
  max-width: 860px;
  margin: 0 auto;
  padding: 18px 16px 0;
}
body.angel-mode .angel-wrap {
  display: block;
  animation: angelFadeRise 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes angelFadeRise {
  from { opacity: 0; transform: translateY(18px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Top Sanctuary Stage Card (3D Mike + Live Stats) */
.angel-card {
  position: relative;
  border-radius: 26px;
  background: rgba(18, 20, 42, 0.76);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(255, 228, 148, 0.42);
  box-shadow: 0 24px 60px rgba(6, 8, 22, 0.65), 0 0 38px rgba(255, 224, 120, 0.12);
  overflow: hidden;
  margin-bottom: 18px;
}
.angel-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 238, 170, 0.10) 0%, transparent 28%);
  pointer-events: none;
}

.angel-head {
  position: relative;
  padding: 16px 18px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  border-bottom: 1px solid rgba(255, 228, 148, 0.18);
  background: rgba(255, 232, 150, 0.06);
}
.angel-head-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.angel-emblem {
  width: 50px;
  height: 50px;
  border-radius: 15px;
  border: 2px solid #ffe066;
  background: radial-gradient(circle at 50% 35%, rgba(255, 236, 160, 0.28), rgba(20, 22, 46, 0.88));
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 0 18px rgba(255, 224, 102, 0.28);
}
.angel-emblem img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.angel-kicker {
  font-size: 0.67rem;
  font-weight: 900;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #e6d5b8;
}
.angel-title {
  font-size: clamp(1.22rem, 4vw, 1.55rem);
  font-weight: 950;
  color: #fff4c2;
  line-height: 1.15;
  text-shadow: 0 0 18px rgba(255, 224, 102, 0.32);
}
.angel-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.angel-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 850;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: rgba(10, 12, 28, 0.56);
  border: 1px solid rgba(255, 228, 148, 0.36);
  color: #fff3c4;
}
.angel-pill.gold {
  background: rgba(255, 210, 70, 0.22);
  border-color: #ffe066;
}

/* 3D Mike Interactive Stage */
.angel-mike-stage {
  position: relative;
  padding: 14px 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background:
    radial-gradient(ellipse 65% 85% at 50% 10%, rgba(255, 236, 158, 0.20), transparent 72%),
    radial-gradient(ellipse 55% 35% at 50% 88%, rgba(255, 183, 3, 0.16), transparent 75%);
  border-bottom: 1px solid rgba(255, 228, 148, 0.14);
}
.angel-stage-badges {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
#angelMikeCanvas {
  width: min(320px, 100%);
  height: 280px;
  display: block;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}
#angelMikeCanvas:active {
  cursor: grabbing;
}
.angel-plate-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 2px;
}
.angel-gear-plate {
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(10, 12, 26, 0.65);
  border: 1px solid rgba(255, 228, 148, 0.42);
  color: #fff4c2;
  font-size: 0.76rem;
  font-weight: 900;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.angel-drag-hint {
  font-size: 0.7rem;
  font-weight: 750;
  color: rgba(230, 217, 197, 0.72);
}

/* Mike Live Stats Under the Model */
.angel-stats-body {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.angel-rank-box {
  background: rgba(14, 16, 34, 0.64);
  border: 1px solid rgba(255, 228, 148, 0.22);
  border-radius: 18px;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.angel-sub-lbl {
  font-size: 0.68rem;
  font-weight: 900;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #c9bc9f;
}
.angel-rank-name {
  font-size: 1.32rem;
  font-weight: 950;
  color: #fffbf0;
  margin-top: 2px;
}
.angel-acc-line {
  font-size: 0.82rem;
  font-weight: 750;
  color: #ffe066;
  margin-top: 2px;
}

.angel-bars-box {
  background: rgba(14, 16, 34, 0.64);
  border: 1px solid rgba(255, 228, 148, 0.20);
  border-radius: 18px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.angel-bar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 850;
  margin-bottom: 6px;
}
.angel-bar-track {
  width: 100%;
  height: 14px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.46);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.angel-bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.angel-bar-fill.xp {
  background: linear-gradient(90deg, #fb8500, #ffe066);
}
.angel-bar-fill.xp.frozen {
  background: linear-gradient(90deg, #64748b, #94a3b8);
}

.angel-split-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.3fr;
  gap: 12px;
}
@media (max-width: 560px) {
  .angel-split-grid { grid-template-columns: 1fr; }
}
.angel-mini-card {
  background: rgba(14, 16, 34, 0.64);
  border: 1px solid rgba(255, 228, 148, 0.22);
  border-radius: 18px;
  padding: 14px 16px;
}
.angel-streak-num {
  font-size: 2rem;
  font-weight: 950;
  color: #fff3b0;
  line-height: 1.1;
  margin-top: 4px;
}
.angel-arch-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}
.angel-arch-av {
  width: 48px;
  height: 48px;
  border-radius: 13px;
  object-fit: cover;
  border: 2px solid #ffe066;
  background: #23203d;
  flex-shrink: 0;
}
.angel-scene-box {
  background: rgba(14, 16, 34, 0.72);
  border: 1px solid rgba(255, 228, 148, 0.24);
  border-left: 4px solid #ffe066;
  border-radius: 16px;
  padding: 13px 16px;
}
.angel-scene-txt {
  margin-top: 5px;
  font-size: 0.91rem;
  font-weight: 650;
  line-height: 1.5;
  color: #f6efe2;
}

/* Angel Helpers Leaderboard Section */
.angel-board-head {
  padding: 15px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  border-bottom: 1px solid rgba(255, 228, 148, 0.18);
  background: rgba(255, 232, 150, 0.08);
}
.angel-board-body {
  padding: 14px 16px 18px;
}
.angel-search-wrap {
  position: relative;
  margin-bottom: 12px;
}
.angel-search-wrap input {
  width: 100%;
  background: rgba(12, 14, 30, 0.72);
  border: 1.5px solid rgba(255, 228, 148, 0.26);
  border-radius: 14px;
  padding: 11px 14px 11px 38px;
  color: #fffbf0;
  font-size: 0.9rem;
  outline: none;
}
.angel-search-wrap input:focus {
  border-color: #ffe066;
  box-shadow: 0 0 0 3px rgba(255, 224, 102, 0.16);
}
.angel-helper-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.angel-helper-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 13px;
  border-radius: 15px;
  background: rgba(28, 30, 56, 0.68);
  border: 1px solid rgba(255, 228, 148, 0.18);
  overflow: hidden;
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.angel-helper-row:hover {
  transform: translateX(3px);
  border-color: rgba(255, 228, 148, 0.45);
}
.angel-helper-row.top1 {
  background: linear-gradient(90deg, rgba(255, 215, 100, 0.24), rgba(255, 244, 200, 0.10) 55%, rgba(165, 180, 252, 0.14));
  border-color: rgba(255, 224, 102, 0.72);
}
.angel-helper-prog {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  background: linear-gradient(90deg, #ffb703, #ffe066);
  opacity: 0.65;
}
.angel-rank-badge {
  min-width: 38px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 0.85rem;
  background: rgba(255, 224, 130, 0.12);
  color: #e6d8c0;
  flex-shrink: 0;
}
.angel-helper-row.top1 .angel-rank-badge {
  background: rgba(255, 210, 70, 0.34);
  color: #fff3b0;
}
.angel-helper-row.top2 .angel-rank-badge {
  background: rgba(226, 232, 240, 0.22);
  color: #f8fafc;
}
.angel-helper-row.top3 .angel-rank-badge {
  background: rgba(245, 158, 11, 0.26);
  color: #fcd34d;
}
.angel-helper-av {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  object-fit: cover;
  border: 1.5px solid rgba(255, 224, 130, 0.45);
  background: #23203d;
  flex-shrink: 0;
}
.angel-helper-fallback {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  background: linear-gradient(135deg, #fb8500, #422c12);
  color: #fff8eb;
  border: 1.5px solid rgba(255, 224, 130, 0.45);
  flex-shrink: 0;
}
.angel-helper-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.angel-helper-name {
  font-weight: 850;
  font-size: 0.96rem;
  color: #fffbf0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.angel-arch-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 215, 90, 0.24);
  border: 1px solid rgba(255, 224, 102, 0.65);
  color: #ffe066;
  font-size: 0.64rem;
  font-weight: 900;
  letter-spacing: 0.05em;
}
.angel-assists-pill {
  padding: 5px 11px;
  border-radius: 10px;
  background: rgba(255, 210, 90, 0.16);
  border: 1px solid rgba(255, 232, 148, 0.40);
  color: #fff3b0;
  font-size: 0.82rem;
  font-weight: 900;
  white-space: nowrap;
  flex-shrink: 0;
}
.angel-back-btn {
  width: 100%;
  margin-top: 14px;
  padding: 12px 16px;
  border-radius: 15px;
  border: 1px solid rgba(255, 228, 148, 0.36);
  background: rgba(255, 232, 150, 0.10);
  color: #fff3c4;
  font-weight: 850;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}
.angel-back-btn:hover {
  background: rgba(255, 232, 150, 0.20);
  transform: translateY(-1px);
}
