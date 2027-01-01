import React from 'react';

const CSS = `
.br-bot{animation:br-bot-float 3.5s ease-in-out infinite}
.br-bot-eye{animation:br-bot-blink 4s infinite;transform-box:fill-box;transform-origin:center}
.br-bot:hover{filter:drop-shadow(0 0 10px #22D3EE)}
@keyframes br-bot-float{50%{transform:translateY(-7px)}}
@keyframes br-bot-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(0.1)}}
@media (prefers-reduced-motion:reduce){.br-bot,.br-bot-eye{animation:none}}
`;

export function RobotBuddy({ onClick }) {
  return (
    <button type="button" onClick={onClick} tabIndex={-1} aria-hidden="true"
      className="br-bot fixed bottom-[4.5rem] right-8 z-40 cursor-pointer">
      <style>{CSS}</style>
      <svg viewBox="0 0 100 112" className="h-14 w-[3.1rem] sm:h-16 sm:w-[3.6rem]">
        <defs>
          <radialGradient id="bot-body" cx="35%" cy="28%" r="80%">
            <stop offset="0" stopColor="#F0FDFF" />
            <stop offset="0.55" stopColor="#9ADDE6" />
            <stop offset="1" stopColor="#24707C" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="108" rx="24" ry="3.5" fill="#000" opacity="0.35" />
        <path d="M50 18V8" stroke="#9ADDE6" strokeWidth="3" />
        <circle cx="50" cy="7" r="5" fill="#22D3EE" />
        <rect x="8" y="38" width="12" height="20" rx="6" fill="url(#bot-body)" />
        <rect x="80" y="38" width="12" height="20" rx="6" fill="url(#bot-body)" />
        <rect x="15" y="17" width="70" height="56" rx="26" fill="url(#bot-body)" />
        <rect x="25" y="29" width="50" height="32" rx="15" fill="#071921" />
        <ellipse className="br-bot-eye" cx="39" cy="43" rx="5" ry="6.5" fill="#22D3EE" />
        <ellipse className="br-bot-eye" cx="61" cy="43" rx="5" ry="6.5" fill="#22D3EE" />
        <path d="M43 53q7 5 14 0" stroke="#22D3EE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M30 78q20-8 40 0l-6 18q-14 8-28 0z" fill="url(#bot-body)" />
        <circle cx="50" cy="85" r="4.5" fill="#22D3EE" />
      </svg>
    </button>
  );
}
