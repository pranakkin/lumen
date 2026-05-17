import React from 'react'

export default function InfoGainScore({ score = 0, size = 'lg' }) {
  if (size === 'sm') {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '3px' }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', fontWeight: 600, color: '#818CF8' }}>
          {score}
        </span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#4B5563' }}>/100</span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', marginLeft: '2px' }}>IGS</span>
      </div>
    )
  }

  return (
    <div
      className="animate-glow-pulse"
      style={{
        padding: '10px 14px',
        background: 'rgba(129,140,248,0.06)',
        border: '1px solid rgba(129,140,248,0.2)',
        borderRadius: '4px',
        minWidth: '110px',
        textAlign: 'center',
      }}
    >
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '28px', fontWeight: 700, color: '#818CF8', lineHeight: 1 }}>
        {score}
      </div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '8px', color: '#6B7280', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '4px' }}>
        Expected Information Gain
      </div>
      <div style={{ marginTop: '6px', height: '3px', background: '#161B24', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: `${score}%`, height: '100%', background: '#818CF8', borderRadius: '2px' }} />
      </div>
    </div>
  )
}
