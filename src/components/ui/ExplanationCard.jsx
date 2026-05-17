import React from 'react'
import ConfidenceBar from './ConfidenceBar'

function TrendBadge({ trend }) {
  const configs = {
    strengthening: { label: '▲ Strengthening', bg: 'rgba(45,212,191,0.1)', border: 'rgba(45,212,191,0.3)', color: '#2DD4BF' },
    weakening: { label: '▼ Weakening', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.3)', color: '#FBBF24' },
    stable: { label: '● Stable', bg: 'rgba(75,85,99,0.2)', border: 'rgba(75,85,99,0.4)', color: '#9CA3AF' },
    ruled_out: { label: '✕ Ruled Out', bg: 'transparent', border: '#4B5563', color: '#6B7280' },
  }
  const c = configs[trend] || configs.stable
  return (
    <span style={{
      fontFamily: "'IBM Plex Mono', monospace",
      fontSize: '10px',
      fontWeight: 500,
      padding: '2px 7px',
      borderRadius: '3px',
      background: c.bg,
      border: `1px solid ${c.border}`,
      color: c.color,
      whiteSpace: 'nowrap',
    }}>
      {c.label}
    </span>
  )
}

export default function ExplanationCard({ explanation, relatedExperiments = [], showDelta = false, delta = 0 }) {
  const isRuledOut = explanation.trend === 'ruled_out'

  return (
    <div
      className="card-base"
      style={{
        padding: '14px',
        opacity: isRuledOut ? 0.45 : 1,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '13px',
          fontWeight: 500,
          color: isRuledOut ? '#6B7280' : '#F1F5F9',
          textDecoration: isRuledOut ? 'line-through' : 'none',
          flex: 1,
          lineHeight: 1.4,
        }}>
          {explanation.name}
        </span>
        <TrendBadge trend={explanation.trend} />
      </div>

      <ConfidenceBar value={explanation.confidence} trend={explanation.trend} showDelta={showDelta} delta={delta} size="sm" />

      <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#2DD4BF' }}>
          {explanation.supportingCount} supporting
        </span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#FBBF24' }}>
          {explanation.contradictingCount} contradicting
        </span>
      </div>

      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#94A3B8', marginTop: '8px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {explanation.description}
      </p>

      {relatedExperiments.length > 0 && (
        <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#2DD4BF', flexShrink: 0 }} />
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#2DD4BF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Discriminated by: {relatedExperiments.join(' · ')}
          </span>
        </div>
      )}
    </div>
  )
}
