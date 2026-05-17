import React from 'react'
import ConfidenceBar from './ConfidenceBar'

function getTrend(score) {
  if (score >= 0.66) return 'strengthening'
  if (score >= 0.33) return 'stable'
  return 'weakening'
}

export default function CoverageMeters({ coverageScores, projectState }) {
  const { priorResults, protocols, deadPaths, literature, openQuestions } = coverageScores
  const p = projectState

  return (
    <div style={{ marginTop: '16px' }}>
      <span className="section-label" style={{ display: 'block', marginBottom: '10px' }}>PROJECT COVERAGE</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <ConfidenceBar label="Prior Results" value={priorResults} trend={getTrend(priorResults)} size="sm" />
        <ConfidenceBar label="Protocols" value={protocols} trend={getTrend(protocols)} size="sm" />
        <ConfidenceBar label="Dead Paths" value={deadPaths} trend="stable" size="sm" />
        <ConfidenceBar label="Literature · Context" value={literature} trend={getTrend(literature)} size="sm" />
        <ConfidenceBar label="Discriminating Questions" value={openQuestions} trend={getTrend(openQuestions)} size="sm" />
      </div>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#4B5563', marginTop: '10px' }}>
        {p.priorResults.length} results · {p.protocols.length} protocols · {p.deadPaths.length} dead paths · {p.literature.length} papers · {p.openQuestions.length} questions
      </p>
    </div>
  )
}
