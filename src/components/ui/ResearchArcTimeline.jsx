import React, { useState } from 'react'

export default function ResearchArcTimeline({ arc = [], onNodeClick = () => {} }) {
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedId, setSelectedId] = useState(null)

  if (arc.length === 0) {
    return (
      <div style={{
        border: '2px dashed rgba(75,85,99,0.4)',
        borderRadius: '6px',
        padding: '32px',
        textAlign: 'center',
      }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#6B7280', margin: 0 }}>
          Research arc will build here as you run and log experiments.
        </p>
      </div>
    )
  }

  const activeEntry = arc.find((e) => e.id === (hoveredId || selectedId))

  return (
    <div>
      <div style={{ overflowX: 'auto', paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', minWidth: 'max-content' }}>
          {arc.map((entry, i) => {
            const isLast = i === arc.length - 1
            const isActive = entry.id === hoveredId || entry.id === selectedId
            return (
              <React.Fragment key={entry.id}>
                <div
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '140px', cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredId(entry.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => { setSelectedId(entry.id === selectedId ? null : entry.id); onNodeClick(entry) }}
                >
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
                    {entry.stepLabel}
                  </span>
                  <div
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      border: '2px solid #2DD4BF',
                      background: isLast ? '#2DD4BF' : isActive ? 'rgba(45,212,191,0.3)' : 'transparent',
                      transition: 'background 0.2s ease',
                    }}
                  />
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    color: '#94A3B8',
                    textAlign: 'center',
                    maxWidth: '120px',
                    marginTop: '8px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {entry.experiment}
                  </p>
                </div>
                {!isLast && (
                  <div style={{ width: '40px', height: '1px', background: '#1A8C7D', flexShrink: 0, alignSelf: 'center', marginBottom: '32px' }} />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {activeEntry && (
        <div className="card-base animate-fade-in" style={{ padding: '16px', marginTop: '12px' }}>
          <span className="section-label">{activeEntry.stepLabel}</span>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 500, color: '#F1F5F9', margin: '4px 0 8px' }}>
            {activeEntry.experiment}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#2DD4BF', whiteSpace: 'nowrap' }}>◆ Key finding:</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#94A3B8' }}>{activeEntry.key_finding}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#818CF8', whiteSpace: 'nowrap' }}>→ Explanation shift:</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#94A3B8' }}>{activeEntry.explanation_impact}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#2DD4BF', whiteSpace: 'nowrap' }}>? Next question:</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#2DD4BF', fontStyle: 'italic' }}>{activeEntry.next_question}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
