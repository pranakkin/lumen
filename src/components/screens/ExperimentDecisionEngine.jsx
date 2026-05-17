import React from 'react'
import { ArrowLeft, AlertTriangle, RefreshCw } from 'lucide-react'
import TopBar from '../layout/TopBar'
import ExperimentBriefCard from '../ui/ExperimentBriefCard'
import ExplanationCard from '../ui/ExplanationCard'
import LoadingScanner from '../ui/LoadingScanner'

export default function ExperimentDecisionEngine(props) {
  const {
    projectState, rankedExperiments, lockedExperiment,
    isLoading, error,
    setCurrentScreen, updateProjectName,
    lockExperiment, regenerateRankings, clearError,
  } = props

  const leftAction = (
    <button className="btn-ghost" onClick={() => setCurrentScreen('vault')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <ArrowLeft size={14} /> Back to Project State
    </button>
  )

  const rightAction = (
    <button
      className="btn-primary"
      disabled={!lockedExperiment}
      onClick={() => setCurrentScreen('results')}
    >
      Log Results for Selected Experiment →
    </button>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#080A0F' }}>
      <TopBar projectName={projectState.projectName} onProjectNameChange={updateProjectName} leftAction={leftAction} rightAction={rightAction} />

      <div style={{ paddingTop: '56px', maxWidth: '1280px', margin: '0 auto', padding: '80px 24px 40px' }}>

        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 120px)' }}>
            <div className="scan-container card-base" style={{ width: '480px', padding: '0' }}>
              <LoadingScanner messages={[
                'Mapping experimental state...',
                'Scoring information gain per explanation...',
                'Ranking by discriminating power...',
                'Resolving competing mechanistic models...',
                'Generating experiment decision briefs...',
              ]} />
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div style={{ maxWidth: '480px', margin: '64px auto 0' }}>
            <div className="card-base" style={{ padding: '32px', textAlign: 'center' }}>
              <AlertTriangle size={24} color="#FBBF24" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 500, color: '#F1F5F9', marginBottom: '8px' }}>Error generating rankings</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#94A3B8', marginBottom: '20px' }}>{error}</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button className="btn-ghost" onClick={() => setCurrentScreen('vault')}>← Back</button>
                <button className="btn-outline" onClick={() => { clearError(); regenerateRankings() }}>Try Again</button>
              </div>
            </div>
          </div>
        )}

        {!isLoading && !error && rankedExperiments.length > 0 && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
              <div>
                <span className="section-label">EXPERIMENT RANKINGS</span>
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#2DD4BF', margin: '3px 0 0' }}>
                  Ranked by expected information gain · {projectState.projectName}
                </p>
              </div>
              <button className="btn-ghost" onClick={regenerateRankings} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RefreshCw size={12} /> Regenerate
              </button>
            </div>

            <div style={{ display: 'flex', gap: '24px' }}>
              {/* Left — experiment cards */}
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {rankedExperiments.map((exp) => (
                  <ExperimentBriefCard
                    key={exp.rank}
                    experiment={exp}
                    isSelected={lockedExperiment?.rank === exp.rank}
                    onSelect={lockExperiment}
                    showWhyLower={exp.rank > 1}
                  />
                ))}
              </div>

              {/* Right — competing explanations */}
              <div style={{ width: '300px', flexShrink: 0, position: 'sticky', top: '72px', alignSelf: 'flex-start' }}>
                <span className="section-label">COMPETING EXPLANATIONS</span>
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', margin: '2px 0 12px' }}>
                  which experiments resolve which
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {projectState.competingExplanations.map((exp) => {
                    const related = rankedExperiments
                      .filter((r) => r.discriminates_between?.toLowerCase().includes(exp.name.toLowerCase().slice(0, 15)))
                      .map((r) => `Experiment ${r.rank}`)
                    return <ExplanationCard key={exp.id} explanation={exp} relatedExperiments={related} />
                  })}
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', marginTop: '16px', paddingTop: '12px' }}>
                  <button className="btn-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={regenerateRankings}>
                    Regenerate Rankings
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {!isLoading && !error && rankedExperiments.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 120px)', gap: '16px' }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#94A3B8' }}>No rankings generated yet.</p>
            <button className="btn-outline" onClick={regenerateRankings}>Generate Now</button>
          </div>
        )}
      </div>
    </div>
  )
}
