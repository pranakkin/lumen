import React, { useState } from 'react'
import { ArrowLeft, AlertTriangle, CheckCircle, ArrowDown, X, HelpCircle } from 'lucide-react'
import TopBar from '../layout/TopBar'
import LoadingScanner from '../ui/LoadingScanner'
import ExplanationCard from '../ui/ExplanationCard'
import ExperimentBriefCard from '../ui/ExperimentBriefCard'
import ResearchArcTimeline from '../ui/ResearchArcTimeline'
import FileUploadZone from '../ui/FileUploadZone'

function StateList({ items = [], icon: Icon, color, strikethrough = false }) {
  if (items.length === 0) {
    return <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#4B5563', fontStyle: 'italic', margin: '4px 0' }}>None</p>
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <Icon size={12} color={color} style={{ marginTop: '2px', flexShrink: 0 }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#94A3B8', textDecoration: strikethrough ? 'line-through' : 'none', lineHeight: 1.5 }}>{item}</span>
        </div>
      ))}
    </div>
  )
}

export default function ResultIntegration(props) {
  const {
    projectState, lockedExperiment, resultText, stateUpdate,
    revisedExperiments, researchArc, isLoading, error,
    explanationDeltas,
    setCurrentScreen, setResultText, updateProjectName,
    integrateResults, lockExperiment, runAnotherCycle, clearError,
  } = props

  const [timestamp] = useState(new Date().toLocaleTimeString())

  const leftAction = (
    <button className="btn-ghost" onClick={() => setCurrentScreen('engine')} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <ArrowLeft size={14} /> Back to Rankings
    </button>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#080A0F' }}>
      <TopBar projectName={projectState.projectName} onProjectNameChange={updateProjectName} leftAction={leftAction} />

      <div style={{ paddingTop: '56px', maxWidth: '1024px', margin: '0 auto', padding: '80px 24px 60px' }}>

        {/* Input phase */}
        {!stateUpdate && !isLoading && (
          <>
            <div style={{ marginBottom: '24px' }}>
              <span className="section-label">LOG EXPERIMENTAL RESULTS</span>
              {lockedExperiment && (
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', color: '#2DD4BF', margin: '4px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  Experiment: {lockedExperiment.experiment_name}
                </p>
              )}
            </div>

            <div className="card-base" style={{ padding: '24px' }}>
              <span className="section-label" style={{ display: 'block', marginBottom: '8px' }}>RESULT DATA</span>
              <textarea
                value={resultText}
                onChange={(e) => setResultText(e.target.value)}
                placeholder="Paste results unformatted — UMAP cluster descriptions, DEG lists (gene names + fold changes), qPCR values, imaging observations, or any raw notes. Lumen will integrate them into the project state."
                style={{
                  width: '100%', minHeight: '220px',
                  background: '#161B24', border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '3px', padding: '12px',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#F1F5F9',
                  resize: 'vertical', outline: 'none', lineHeight: 1.6,
                }}
                onFocus={(e) => e.target.style.borderColor = '#2DD4BF'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
              />
              <div style={{ marginTop: '12px' }}>
                <FileUploadZone
                  category="result"
                  categoryLabel="Result Data File"
                  acceptedTypes=".txt,.csv,.tsv,.md"
                  onFileAdded={(f) => setResultText((prev) => prev + (prev ? '\n\n' : '') + f.content)}
                />
              </div>
              <button
                className="btn-primary"
                disabled={!resultText.trim()}
                onClick={integrateResults}
                style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              >
                Integrate Results into Project State →
              </button>
            </div>

            {error && (
              <div className="card-base" style={{ padding: '20px', marginTop: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <AlertTriangle size={16} color="#FBBF24" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#F1F5F9', margin: '0 0 8px' }}>{error}</p>
                  <button className="btn-outline" onClick={() => { clearError(); integrateResults() }}>Try Again</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="scan-container card-base" style={{ maxWidth: '480px', margin: '64px auto 0' }}>
            <LoadingScanner messages={[
              'Integrating results into experimental state...',
              'Updating explanation confidence scores...',
              'Recalculating information gain across explanations...',
              'Generating revised experiment rankings...',
              'Building research arc entry...',
            ]} />
          </div>
        )}

        {/* Results phase */}
        {stateUpdate && !isLoading && (
          <>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
              {/* Left — state update */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ marginBottom: '16px' }}>
                  <span className="section-label">STATE UPDATE</span>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', marginLeft: '8px' }}>{timestamp}</span>
                </div>

                <div className="card-base" style={{ padding: '16px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <span className="badge badge-success" style={{ display: 'inline-block', marginBottom: '6px' }}>CONFIRMED</span>
                      <StateList items={stateUpdate.confirmed} icon={CheckCircle} color="#34D399" />
                    </div>
                    <div>
                      <span className="badge badge-amber" style={{ display: 'inline-block', marginBottom: '6px' }}>CONTRADICTED</span>
                      <StateList items={stateUpdate.contradicted} icon={ArrowDown} color="#FBBF24" />
                    </div>
                    <div>
                      <span className="badge badge-muted" style={{ display: 'inline-block', marginBottom: '6px' }}>RULED OUT</span>
                      <StateList items={stateUpdate.ruled_out} icon={X} color="#6B7280" strikethrough />
                    </div>
                    <div>
                      <span className="badge badge-teal" style={{ display: 'inline-block', marginBottom: '6px' }}>NEW QUESTIONS</span>
                      <StateList items={stateUpdate.new_discriminating_questions} icon={HelpCircle} color="#2DD4BF" />
                    </div>
                  </div>
                </div>

                <div className="card-base" style={{ padding: '16px', marginBottom: '16px', background: '#161B24' }}>
                  <span className="section-label" style={{ display: 'block', marginBottom: '8px' }}>SUMMARY</span>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#F1F5F9', lineHeight: 1.7, margin: 0 }}>{stateUpdate.summary}</p>
                </div>

                <span className="section-label" style={{ display: 'block', marginBottom: '10px' }}>UPDATED EXPLANATIONS</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {projectState.competingExplanations.map((exp) => (
                    <ExplanationCard
                      key={exp.id}
                      explanation={exp}
                      showDelta={true}
                      delta={explanationDeltas?.[exp.id] || 0}
                    />
                  ))}
                </div>
              </div>

              {/* Right — revised rankings */}
              <div style={{ width: '360px', flexShrink: 0 }}>
                <span className="section-label" style={{ display: 'block', marginBottom: '4px' }}>REVISED RANKINGS</span>
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', marginBottom: '12px' }}>post-result update</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {revisedExperiments.map((exp) => (
                    <ExperimentBriefCard
                      key={exp.rank}
                      experiment={exp}
                      isSelected={lockedExperiment?.rank === exp.rank}
                      onSelect={lockExperiment}
                      showWhyLower={exp.rank > 1}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Research arc */}
            <div style={{ marginBottom: '32px' }}>
              <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>RESEARCH ARC</span>
              <ResearchArcTimeline arc={researchArc} />
            </div>

            {/* Bottom actions */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-outline" onClick={runAnotherCycle}>Run Another Experiment Cycle →</button>
              <button className="btn-ghost" onClick={() => setCurrentScreen('vault')}>← Return to Project State</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
