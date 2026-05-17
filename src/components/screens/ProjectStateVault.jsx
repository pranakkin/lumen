import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Trash2, GitBranch } from 'lucide-react'
import TopBar from '../layout/TopBar'
import ExplanationCard from '../ui/ExplanationCard'
import CoverageMeters from '../ui/CoverageMeters'
import FileUploadZone from '../ui/FileUploadZone'

function ItemCard({ item, onRemove, isDeadPath = false }) {
  const [expanded, setExpanded] = useState(false)
  const preview = item.content ? item.content.slice(0, 180) + (item.content.length > 180 ? '...' : '') : ''

  return (
    <div style={{
      background: isDeadPath ? 'rgba(251,191,36,0.04)' : '#161B24',
      border: `1px solid ${isDeadPath ? 'rgba(251,191,36,0.15)' : 'rgba(255,255,255,0.07)'}`,
      borderRadius: '4px',
      padding: '10px 12px',
      marginBottom: '6px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', fontWeight: 500, color: isDeadPath ? '#FBBF24' : '#F1F5F9', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {isDeadPath ? '⊘ ' : ''}{item.label}
        </span>
        <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
          <button onClick={() => setExpanded(!expanded)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '2px' }}>
            {expanded ? <ChevronDown size={12} color="#6B7280" /> : <ChevronRight size={12} color="#6B7280" />}
          </button>
          <button onClick={onRemove} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '2px' }}>
            <Trash2 size={12} color="#6B7280" />
          </button>
        </div>
      </div>
      {expanded ? (
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: '#94A3B8', marginTop: '6px', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
          {item.content}
        </p>
      ) : (
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: '#94A3B8', marginTop: '4px', lineHeight: 1.5 }}>
          {preview}
        </p>
      )}
    </div>
  )
}

function AccordionSection({ title, count, items, onRemove, onFileAdded, category, categoryLabel, isDeadPath = false, isLiterature = false, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen || items.length > 0)

  return (
    <div style={{ marginBottom: '16px' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'transparent', border: 'none', cursor: 'pointer', padding: '6px 0',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="section-label" style={{ color: isDeadPath ? '#FBBF24' : undefined }}>
            {title}
            {isLiterature && <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', fontStyle: 'italic', marginLeft: '6px' }}>(context only)</span>}
          </span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', padding: '1px 6px', background: 'rgba(75,85,99,0.2)', border: '1px solid rgba(75,85,99,0.4)', borderRadius: '3px', color: '#9CA3AF' }}>
            {count}
          </span>
        </div>
        {open ? <ChevronDown size={12} color="#6B7280" /> : <ChevronRight size={12} color="#6B7280" />}
      </button>

      {open && (
        <div style={{ paddingTop: '10px' }}>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onRemove={() => onRemove(category, item.id)} isDeadPath={isDeadPath} />
          ))}
          <FileUploadZone onFileAdded={onFileAdded} category={category} categoryLabel={categoryLabel} />
        </div>
      )}
    </div>
  )
}

export default function ProjectStateVault(props) {
  const {
    projectState, coverageScores, hasMinimumState,
    updateProjectName, addItem, removeItem,
    addOpenQuestion, removeOpenQuestion,
    loadDemo, resetProject, generateRankings,
  } = props

  const [questionDraft, setQuestionDraft] = useState('')

  function handleAddQuestion(e) {
    if (e.key === 'Enter' && questionDraft.trim()) {
      addOpenQuestion(questionDraft)
      setQuestionDraft('')
    }
  }

  function handleAddQuestionClick() {
    if (questionDraft.trim()) {
      addOpenQuestion(questionDraft)
      setQuestionDraft('')
    }
  }

  const hasContent = projectState.priorResults.length > 0

  return (
    <div style={{ minHeight: '100vh', background: '#080A0F' }}>
      <TopBar
        projectName={projectState.projectName}
        onProjectNameChange={updateProjectName}
      />

      <div style={{ paddingTop: '56px', paddingBottom: '80px', maxWidth: '1280px', margin: '0 auto', padding: '80px 24px 80px' }}>
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Left column */}
          <div style={{ flex: '0 0 58%', minWidth: 0 }}>
            <AccordionSection
              title="PRIOR RESULTS" count={projectState.priorResults.length}
              items={projectState.priorResults} onRemove={removeItem}
              onFileAdded={(f) => addItem('priorResults', f)}
              category="priorResults" categoryLabel="Prior Result"
            />
            <AccordionSection
              title="PROTOCOLS" count={projectState.protocols.length}
              items={projectState.protocols} onRemove={removeItem}
              onFileAdded={(f) => addItem('protocols', f)}
              category="protocols" categoryLabel="Protocol"
            />
            <AccordionSection
              title="DEAD PATHS" count={projectState.deadPaths.length}
              items={projectState.deadPaths} onRemove={removeItem}
              onFileAdded={(f) => addItem('deadPaths', f)}
              category="deadPaths" categoryLabel="Dead Path / Failed Experiment"
              isDeadPath
            />
            <AccordionSection
              title="LITERATURE" count={projectState.literature.length}
              items={projectState.literature} onRemove={removeItem}
              onFileAdded={(f) => addItem('literature', f)}
              category="literature" categoryLabel="Literature / Paper"
              isLiterature
            />

            {/* Open questions */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: '6px', marginBottom: '10px' }}>
                <span className="section-label">OPEN DISCRIMINATING QUESTIONS</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', padding: '1px 6px', background: 'rgba(75,85,99,0.2)', border: '1px solid rgba(75,85,99,0.4)', borderRadius: '3px', color: '#9CA3AF' }}>
                  {projectState.openQuestions.length}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                {projectState.openQuestions.map((q, i) => (
                  <span key={i} className="badge badge-teal" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', maxWidth: '100%' }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>{q}</span>
                    <button onClick={() => removeOpenQuestion(i)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#2DD4BF', padding: 0, lineHeight: 1 }}>✕</button>
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={questionDraft}
                  onChange={(e) => setQuestionDraft(e.target.value)}
                  onKeyDown={handleAddQuestion}
                  placeholder="Type a discriminating question and press Enter..."
                  style={{
                    flex: 1, background: '#161B24', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '3px', padding: '8px 10px',
                    fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#F1F5F9',
                    outline: 'none',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#2DD4BF'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
                />
                <button className="btn-outline" onClick={handleAddQuestionClick}>+</button>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div style={{ flex: '0 0 42%', minWidth: 0 }}>
            <div style={{ marginBottom: '8px' }}>
              <span className="section-label">COMPETING EXPLANATIONS</span>
              <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', color: '#6B7280', margin: '2px 0 12px' }}>active mechanistic models</p>
            </div>

            {projectState.competingExplanations.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {projectState.competingExplanations.map((exp) => (
                  <ExplanationCard key={exp.id} explanation={exp} />
                ))}
              </div>
            ) : (
              <div style={{ border: '2px dashed rgba(75,85,99,0.4)', borderRadius: '6px', padding: '32px', textAlign: 'center' }}>
                <GitBranch size={24} color="#4B5563" style={{ margin: '0 auto 8px' }} />
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#6B7280', margin: 0 }}>
                  Competing explanations appear here when you load the demo project.
                </p>
              </div>
            )}

            <CoverageMeters coverageScores={coverageScores} projectState={projectState} />
          </div>
        </div>
      </div>

      {/* Bottom action bar */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, height: '64px',
        background: '#0F1117', borderTop: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px', zIndex: 50,
      }}>
        <div>
          {hasContent ? (
            <button className="btn-ghost" onClick={resetProject}>Reset Project</button>
          ) : (
            <button className="btn-amber" onClick={loadDemo}>⊕ Load GBM Demo Project</button>
          )}
        </div>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#4B5563' }}>
          {projectState.priorResults.length} results · {projectState.protocols.length} protocols · {projectState.deadPaths.length} dead paths · {projectState.literature.length} papers · {projectState.openQuestions.length} questions
        </span>
        <button
          className="btn-primary"
          disabled={!hasMinimumState}
          onClick={generateRankings}
        >
          Generate Experiment Rankings →
        </button>
      </div>
    </div>
  )
}
