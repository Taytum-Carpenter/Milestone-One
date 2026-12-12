 /* ===== COLORS: light theme (default) ===== */
:root {
  --bg: #f2f7f8;
  --surface: #ffffff;
  --surface-alt: #e6f0ee;
  --text: #1f2a2e;
  --text-muted: #4a5a5e;
  --primary: #315c54;        /* Teal: 7:1 on light backgrounds */
  --primary-strong: #24453f;
  --on-primary: #ffffff;
  --accent: #6b3fa0;         /* Purple */
  --sunny: #f5c518;          /* Yellow: decoration only, never text */
  --border: #c9dcd8;
  --error: #b3261e;
  --success: #1e6b3a;
  --shadow: 0 10px 25px rgba(31, 42, 46, 0.12);
  --radius: 16px;
  --header-height: 68px;
  color-scheme: light;
}

/* ===== COLORS: dark theme (turned on by the Dark mode button) ===== */
[data-theme="dark"] {
  --bg: #12181b;
  --surface: #1c2629;
  --surface-alt: #243236;
  --text: #eef3f2;
  --text-muted: #a9b8b6;
  --primary: #7fd1c0;
  --primary-strong: #a6e3d6;
  --on-primary: #12181b;
  --accent: #c4a6ff;
  --border: #33464b;
  --error: #ff8a80;
  --success: #6ee7a0;
  --shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  color-scheme: dark;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

[hidden] {
  display: none !important;
}

html {
  scroll-behavior: smooth;
}

[id] {
  scroll-margin-top: calc(var(--header-height) + 16px);
}

body {
  font-family: 'Nunito', sans-serif;
  font-size: 1.05rem;
  line-height: 1.65;
  background-color: var(--bg);
  color: var(--text);
  transition: background-color 0.4s ease, color 0.4s ease;
}

main:focus {
  outline: none;
}

h1, h2, h3 {
  font-family: 'Fredoka', sans-serif;
  font-weight: 600;
  line-height: 1.2;
  color: var(--text);
}

h1 {
  font-size: clamp(2.4rem, 7vw, 4rem);
  margin-bottom: 16px;
}

h2 {
  font-size: 1.75rem;
  margin-bottom: 16px;
}

/* Yellow underline under every section heading */
h2::after {
  content: "";
  display: block;
  width: 60px;
  height: 5px;
  margin-top: 8px;
  border-radius: 999px;
  background-color: var(--sunny);
}

h3 {
  font-size: 1.3rem;
}

p {
  margin-bottom: 12px;
}

a {
  color: var(--primary);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

ul {
  list-style: none;
}

/* Visible focus for keyboard users */
a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
  padding: 0;
}

.skip-link {
  position: absolute;
  left: 16px;
  top: -100px;
  z-index: 200;
  background-color: var(--primary);
  color: var(--on-primary);
  padding: 12px 20px;
  border-radius: 0 0 12px 12px;
  font-weight: 700;
  text-decoration: none;
}

.skip-link:focus {
  top: 0;
}

/* ===== BUTTONS ===== */
.btn {
  display: inline-block;
  background-color: var(--primary);
  color: var(--on-primary);
  font-family: 'Fredoka', sans-serif;
  font-size: 1.05rem;
  font-weight: 500;
  text-decoration: none;
  padding: 12px 24px;
  border: 2px solid transparent;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
}

.btn:hover,
.btn:focus-visible {
  background-color: var(--primary-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.btn-outline {
  background-color: transparent;
  color: var(--primary);
  border-color: var(--primary);
}

.btn-outline:hover,
.btn-outline:focus-visible {
  background-color: var(--primary);
  color: var(--on-primary);
}

.btn-small {
  font-size: 0.95rem;
  padding: 8px 18px;
}

/* ===== HEADER AND MENU ===== */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  transition: box-shadow 0.3s ease, background-color 0.4s ease;
}

.site-header.is-scrolled {
  box-shadow: var(--shadow);
}

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  min-height: var(--header-height);
  padding: 10px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.brand {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font: inherit;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text);
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: 999px;
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--primary);
}

.nav-toggle {
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: 2px solid var(--border);
  border-radius: 12px;
  cursor: pointer;
}

.js .nav-toggle {
  display: flex;
}

.nav-toggle-bar,
.nav-toggle-bar::before,
.nav-toggle-bar::after {
  display: block;
  width: 22px;
  height: 2px;
  background-color: var(--text);
  border-radius: 2px;
  transition: transform 0.3s ease, background-color 0.3s ease;
}

.nav-toggle-bar {
  position: relative;
}

.nav-toggle-bar::before,
.nav-toggle-bar::after {
  content: "";
  position: absolute;
  left: 0;
}

.nav-toggle-bar::before { top: -7px; }
.nav-toggle-bar::after { top: 7px; }

.nav-toggle[aria-expanded="true"] .nav-toggle-bar {
  background-color: transparent;
}

.nav-toggle[aria-expanded="true"] .nav-toggle-bar::before {
  transform: translateY(7px) rotate(45deg);
}

.nav-toggle[aria-expanded="true"] .nav-toggle-bar::after {
  transform: translateY(-7px) rotate(-45deg);
}

.primary-nav {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 4px;
  padding: 8px 0;
}

.js .primary-nav {
  display: none;
}

.js .primary-nav.is-open {
  display: flex;
}

.primary-nav a {
  color: var(--text);
  text-decoration: none;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.primary-nav a:hover {
  background-color: var(--surface-alt);
  color: var(--primary);
}

.primary-nav a[aria-current="page"] {
  background-color: var(--surface-alt);
  color: var(--primary);
}

/* ===== HERO ===== */
.hero,
.page-hero {
  position: relative;
  overflow: hidden;
  padding: 56px 16px;
  background-color: var(--bg);
  background-image:
    radial-gradient(circle at 10% 20%, rgba(127, 209, 192, 0.35), transparent 40%),
    radial-gradient(circle at 90% 10%, rgba(196, 166, 255, 0.35), transparent 40%),
    radial-gradient(circle at 70% 90%, rgba(245, 197, 24, 0.25), transparent 40%);
}

.hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  gap: 40px;
  align-items: center;
}

.page-hero {
  text-align: center;
}

.eyebrow {
  font-weight: 700;
  color: var(--text-muted);
}

.highlight {
  color: var(--accent);
  background-image: linear-gradient(transparent 70%, rgba(245, 197, 24, 0.55) 70%);
  padding: 0 4px;
}

.typed-line {
  font-size: 1.35rem;
  font-weight: 700;
  min-height: 2.2em;
  margin-bottom: 24px;
}

.typed {
  color: var(--primary);
}

/* Blinking cursor after the typed words */
.typed::after {
  content: "|";
  margin-left: 2px;
  color: var(--accent);
  animation: caret 1s steps(1) infinite;
}

@keyframes caret {
  50% { opacity: 0; }
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* ===== BYTE THE ROBOT (built with CSS only) ===== */
.byte-zone {
  text-align: center;
}

.robot {
  --robot-color: #315c54;
  width: 200px;
  margin: 0 auto;
  padding-top: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.robot-antenna {
  position: relative;
  width: 4px;
  height: 26px;
  margin: 0 auto;
  background-color: var(--text-muted);
}

.robot-bulb {
  position: absolute;
  top: -12px;
  left: 50%;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  transform: translateX(-50%);
  background-color: var(--sunny);
  box-shadow: 0 0 14px var(--sunny);
  animation: bulb 1.4s ease-in-out infinite alternate;
}

@keyframes bulb {
  from { box-shadow: 0 0 4px var(--sunny); }
  to { box-shadow: 0 0 20px var(--sunny); }
}

.robot-head {
  position: relative;
  width: 140px;
  height: 100px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  padding-bottom: 14px;
  background-color: var(--robot-color);
  border: 4px solid rgba(0, 0, 0, 0.15);
  border-radius: 26px;
  transition: background-color 0.4s ease;
}

.robot-eye {
  position: relative;
  width: 28px;
  height: 28px;
  background-color: #ffffff;
  border-radius: 50%;
  animation: blink 4s infinite;
}

.robot-eye::after {
  content: "";
  position: absolute;
  top: 8px;
  left: 8px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #12181b;
}

@keyframes blink {
  0%, 92%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}

.robot-mouth {
  position: absolute;
  bottom: 14px;
  left: 50%;
  width: 44px;
  height: 8px;
  transform: translateX(-50%);
  background-color: #ffffff;
  border-radius: 0 0 14px 14px;
}

.robot-body {
  position: relative;
  width: 110px;
  height: 90px;
  margin: 8px auto 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--robot-color);
  border: 4px solid rgba(0, 0, 0, 0.15);
  border-radius: 22px;
  transition: background-color 0.4s ease;
}

/* Little screen with a scanning line */
.robot-screen {
  position: relative;
  width: 54px;
  height: 36px;
  overflow: hidden;
  background-color: #12181b;
  border-radius: 8px;
}

.robot-screen::after {
  content: "";
  position: absolute;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #6ee7a0;
  animation: scan 2s linear infinite;
}

@keyframes scan {
  from { top: 0; }
  to { top: 100%; }
}

.robot-arm {
  position: absolute;
  top: 10px;
  width: 20px;
  height: 62px;
  background-color: var(--robot-color);
  border: 4px solid rgba(0, 0, 0, 0.15);
  border-radius: 12px;
  transform-origin: top center;
  transition: background-color 0.4s ease;
}

.robot-arm-left {
  left: -28px;
  transform: rotate(12deg);
}

.robot-arm-right {
  right: -28px;
  transform: rotate(-12deg);
}

/* While Byte is talking: wave and move the mouth */
.robot.is-talking .robot-arm-right {
  animation: wave 0.35s ease-in-out infinite alternate;
}

.robot.is-talking .robot-mouth {
  animation: talk 0.2s ease-in-out infinite alternate;
}

@keyframes wave {
  from { transform: rotate(-20deg); }
  to { transform: rotate(-150deg); }
}

@keyframes talk {
  from { height: 6px; }
  to { height: 16px; }
}

.speech-bubble {
  position: relative;
  max-width: 380px;
  margin: 24px auto 20px;
  padding: 14px 18px;
  background-color: var(--surface);
  color: var(--text);
  border: 2px solid var(--primary);
  border-radius: 18px;
  font-weight: 700;
  box-shadow: var(--shadow);
}

.speech-bubble::before {
  content: "";
  position: absolute;
  top: -12px;
  left: 50%;
  width: 20px;
  height: 20px;
  transform: translateX(-50%) rotate(45deg);
  background-color: var(--surface);
  border-left: 2px solid var(--primary);
  border-top: 2px solid var(--primary);
}

.byte-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.swatch-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
}

.swatches {
  display: flex;
  gap: 10px;
}

.swatch {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid var(--surface);
  box-shadow: 0 0 0 2px var(--border);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.swatch:hover {
  transform: scale(1.12);
}

.swatch[aria-pressed="true"] {
  box-shadow: 0 0 0 3px var(--accent);
}

.swatch-teal { background-color: #315c54; }
.swatch-purple { background-color: #6b3fa0; }
.swatch-yellow { background-color: #d99a00; }

/* ===== CONTENT SECTIONS ===== */
.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px 48px;
}

.section-block {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;
  margin-bottom: 32px;
  transition: background-color 0.4s ease;
}

.section-tip {
  color: var(--text-muted);
  font-weight: 700;
}

.info-grid {
  display: grid;
  gap: 0 32px;
}

/* Photo cards */
.photo-grid {
  display: grid;
  gap: 24px;
}

.photo-card {
  background-color: var(--surface-alt);
  border-radius: var(--radius);
  padding: 12px;
  transition: transform 0.3s ease;
}

.photo-card:hover {
  transform: rotate(-1deg) scale(1.02);
}

.photo-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 12px;
}

.photo-card figcaption {
  margin-top: 10px;
  text-align: center;
  font-weight: 700;
  color: var(--text-muted);
}

/* About cards */
.about-grid {
  display: grid;
  gap: 20px;
}

.about-card {
  text-align: center;
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: 24px 20px;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.about-card:hover {
  transform: translateY(-6px) rotate(-1deg);
  border-color: var(--primary);
}

.about-icon {
  display: block;
  font-size: 2.4rem;
  margin-bottom: 8px;
}

.about-card p {
  margin-bottom: 0;
}

/* Skill and interest chips */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.chip {
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: 999px;
  padding: 8px 18px;
  font-weight: 700;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.chip:hover {
  transform: translateY(-3px) rotate(-2deg);
  border-color: var(--primary);
}

/* ===== FLIP CARDS (Projects) ===== */
.project-grid {
  display: grid;
  gap: 24px;
}

.flip-card {
  perspective: 1000px;
}

.flip-inner {
  height: 100%;
  display: grid;
  gap: 16px;
  transition: transform 0.6s ease;
  transform-style: preserve-3d;
}

.flip-face {
  min-height: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 14px;
  text-align: center;
  padding: 24px;
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-top: 6px solid var(--primary);
  border-radius: var(--radius);
}

.flip-back {
  border-top-color: var(--accent);
}

.flip-back p {
  margin-bottom: 0;
}

.flip-icon {
  font-size: 3rem;
  line-height: 1;
}

/* Without JavaScript, both sides simply show one under the other */
.flip-btn {
  display: none;
}

.js .flip-btn {
  display: inline-block;
}

.js .flip-inner {
  gap: 0;
}

.js .flip-face {
  grid-area: 1 / 1;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.js .flip-back {
  transform: rotateY(180deg);
}

.js .flip-card.is-flipped .flip-inner {
  transform: rotateY(180deg);
}

/* ===== ROBOT QUIZ ===== */
.quiz-block {
  border-top: 6px solid var(--accent);
}

.quiz-progress {
  font-weight: 700;
  color: var(--accent);
}

.quiz-question {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.35rem;
  font-weight: 500;
  margin-bottom: 16px;
}

.quiz-answers {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
}

.quiz-answer {
  width: 100%;
  text-align: left;
  padding: 14px 18px;
  font: inherit;
  font-weight: 700;
  color: var(--text);
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.quiz-answer:hover:not(:disabled) {
  border-color: var(--primary);
  transform: translateX(4px);
}

.quiz-answer:disabled {
  cursor: default;
}

.quiz-answer.is-correct {
  border-color: var(--success);
  border-width: 3px;
}

.quiz-answer.is-wrong {
  border-color: var(--error);
  border-width: 3px;
}

.quiz-feedback {
  font-weight: 700;
  min-height: 1.6em;
}

.quiz-feedback.is-correct { color: var(--success); }
.quiz-feedback.is-wrong { color: var(--error); }

/* ===== CONTACT FORM ===== */
.form-group {
  margin-bottom: 18px;
}

label {
  display: block;
  font-weight: 700;
  margin-bottom: 6px;
}

input[type="text"],
input[type="email"],
textarea {
  width: 100%;
  padding: 12px;
  font: inherit;
  color: var(--text);
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: 12px;
  transition: border-color 0.2s ease;
}

input[type="text"]:focus,
input[type="email"]:focus,
textarea:focus {
  border-color: var(--primary);
}

input[aria-invalid="true"],
textarea[aria-invalid="true"] {
  border-color: var(--error);
}

.error-message {
  color: var(--error);
  font-weight: 700;
  margin: 6px 0 0;
}

.char-count {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 6px 0 0;
}

.char-count.near-limit {
  color: var(--error);
  font-weight: 700;
}

.topic-group {
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  margin-bottom: 18px;
}

.topic-group legend {
  font-weight: 700;
  padding: 0 8px;
}

.topic-options {
  display: grid;
  gap: 10px;
}

.topic-option {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 12px 14px;
  background-color: var(--surface-alt);
  border: 2px solid var(--border);
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.topic-option:hover,
.topic-option:has(input:checked) {
  border-color: var(--primary);
}

.topic-option input {
  width: 20px;
  height: 20px;
  accent-color: var(--primary);
}

.form-status {
  margin-top: 16px;
  font-weight: 700;
}

.form-status.is-error { color: var(--error); }
.form-status.is-success { color: var(--success); }

/* Confetti pieces (added by JavaScript after the form is sent) */
.confetti {
  position: fixed;
  inset: 0;
  z-index: 300;
  overflow: hidden;
  pointer-events: none;
}

.confetti-piece {
  position: absolute;
  top: -20px;
  width: 10px;
  height: 14px;
  border-radius: 2px;
  animation-name: confetti-fall;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes confetti-fall {
  to { transform: translateY(110vh) rotate(720deg); }
}

/* ===== FOOTER AND BACK-TO-TOP ===== */
.site-footer {
  text-align: center;
  padding: 32px 16px;
  background-color: var(--surface);
  border-top: 1px solid var(--border);
}

.site-footer p {
  margin-bottom: 4px;
}

.footer-note {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 150;
  width: 50px;
  height: 50px;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--on-primary);
  background-color: var(--primary);
  border: none;
  border-radius: 50%;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.to-top:hover {
  background-color: var(--primary-strong);
  transform: translateY(-3px);
}

/* ===== SCROLL REVEAL ===== */
.js .reveal {
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.js .reveal.is-visible {
  opacity: 1;
  transform: none;
}

/* ===== SMALL PHONES: shorter theme button ===== */
@media (max-width: 480px) {
  .theme-text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
}

/* ===== TABLET (768px+) ===== */
@media (min-width: 768px) {
  .photo-grid,
  .project-grid,
  .info-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .about-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .topic-options {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .section-block {
    padding: 32px;
  }
}

/* ===== DESKTOP (900px+) ===== */
@media (min-width: 900px) {
  .hero {
    padding: 72px 24px;
  }
  .hero-inner {
    grid-template-columns: 1.2fr 1fr;
  }
  .nav-toggle,
  .js .nav-toggle {
    display: none;
  }
  .primary-nav,
  .js .primary-nav {
    display: flex;
    flex-direction: row;
    width: auto;
    padding: 0;
    order: 2;
    margin-left: auto;
  }
  .header-actions {
    order: 3;
    margin-left: 8px;
  }
}

/* ===== WIDE DESKTOP (1200px+) ===== */
@media (min-width: 1200px) {
  .project-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* ===== REDUCED MOTION: no animations for people who ask for less motion ===== */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .js .reveal {
    opacity: 1;
    transform: none;
  }
}
