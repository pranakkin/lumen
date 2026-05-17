import React from 'react'

export default function LumenLogo({ className = '' }) {
  return (
    <div className={`flex items-center gap-[10px] ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="4" fill="#2DD4BF" />
        <line x1="16" y1="12" x2="16" y2="2" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="20" x2="16" y2="30" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <line x1="12" y1="14" x2="3.34" y2="9" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="18" x2="28.66" y2="23" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <line x1="12" y1="18" x2="3.34" y2="23" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
        <line x1="20" y1="14" x2="28.66" y2="9" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col">
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '14px', fontWeight: 600, color: '#F1F5F9', letterSpacing: '0.15em' }}>
          LUMEN
        </span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', fontWeight: 400, color: '#6B7280', letterSpacing: '0.08em' }}>
          experimental decision system
        </span>
      </div>
    </div>
  )
}
