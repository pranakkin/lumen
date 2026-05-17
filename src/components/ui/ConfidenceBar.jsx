import React, { useEffect, useState } from 'react'

function getTrendColor(trend) {
  if (trend === 'ruled_out') return '#4B5563'
  if (trend === 'weakening') return '#FBBF24'
  if (trend === 'strengthening') return '#2DD4BF'
  return '#818CF8'
}

export default function ConfidenceBar({ value = 0, trend = 'stable', label, showDelta = false, delta = 0, size = 'md' }) {
  const [animKey, setAnimKey] = useState(0)
  const color = getTrendColor(trend)
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  const barHeight = size === 'sm' ? '4px' : '6px'

  useEffect(() => {
    setAnimKey((k) => k + 1)
  }, [value])

  return (
    <div style={{ width: '100%' }}>
      {label && (
        <span className="section-label" style={{ display: 'block', marginBottom: '4px' }}>
          {label}
        </span>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            flex: 1,
            height: barHeight,
            background: '#161B24',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            key={animKey}
            className="bar-fill"
            style={{
              '--target-width': `${pct}%`,
              background: color,
              height: '100%',
              borderRadius: '2px',
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '11px',
            color: color,
            minWidth: '32px',
            textAlign: 'right',
          }}
        >
          {pct}%
        </span>
      </div>
      {showDelta && delta !== 0 && (
        <div
          className="animate-fade-in"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            color: delta > 0 ? '#2DD4BF' : '#FBBF24',
            marginTop: '2px',
          }}
        >
          {delta > 0 ? `▲ +${delta}%` : `▼ ${delta}%`}
        </div>
      )}
    </div>
  )
}
