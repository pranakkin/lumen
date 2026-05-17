import React, { useState } from 'react'
import { ChevronDown, Link2, AlertTriangle, Package, Shield, BarChart2, XCircle } from 'lucide-react'
import InfoGainScore from './InfoGainScore'

function CollapsibleSection({ sectionKey, label, items = [], color = '#94A3B8', icon: Icon, expandedSections, toggleSection }) {
  const isExpanded = expandedSections.has(sectionKey)
  if (!items || items.length === 0) return null

  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <button
        onClick={(e) => { e.stopPropagation(); toggleSection(sectionKey) }}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 0',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {Icon && <Icon size={12} color="#6B7280" />}
          <span className="section-label">{label}</span>
        </div>
        <ChevronDown
          size={12}
          color="#6B7280"
          style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
        />
      </button>
      {isExpanded && (
        <div className="animate-slide-up" style={{ paddingBottom: '8px' }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '4px' }}>
              <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: color, marginTop: '5px', flexShrink: 0 }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color, lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ExperimentBriefCard({ experiment, isSelected, onSelect, showWhyLower = false }) {
  const [expandedSections, setExpandedSections] = useState(new Set())

  function toggleSection(key) {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const rankLabel = String(experiment.rank).padStart(2, '0')

  return (
    <div
      className={`card-base ${isSelected ? 'card-selected' : ''}`}
      style={{ padding: '20px', cursor: 'pointer' }}
      onClick={() => onSelect(experiment)}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
        <div style={{
          width: '28px', height: '28px', flexShrink: 0,
          background: 'rgba(129,140,248,0.12)',
          border: '1px solid rgba(129,140,248,0.3)',
          borderRadius: '3px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', fontWeight: 600, color: '#818CF8',
        }}>
          {rankLabel}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', fontWeight: 500, color: '#F1F5F9', lineHeight: 1.4, margin: 0 }}>
            {experiment.experiment_name}
          </p>
        </div>
        <InfoGainScore score={experiment.information_gain_score || 0} size="lg" />
      </div>

      {/* Badges */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        <span className="badge badge-teal" style={{ maxWidth: '260px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {(experiment.assay_type || '').slice(0, 50)}
        </span>
        <span className="badge badge-muted">{experiment.time_cost_tier}</span>
      </div>

      {/* Discriminates between — always visible */}
      <div style={{ marginBottom: '10px' }}>
        <span className="section-label">RESOLVES</span>
        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: '#2DD4BF', margin: '3px 0' }}>
          {experiment.discriminates_between}
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
          {experiment.discrimination_logic}
        </p>
      </div>

      {/* Rationale — always visible */}
      <div style={{ marginBottom: '12px' }}>
        <span className="section-label">RATIONALE</span>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#F1F5F9', margin: '4px 0 0', lineHeight: 1.6 }}>
          {experiment.rationale}
        </p>
      </div>

      {/* Collapsible sections */}
      <CollapsibleSection sectionKey="evidence" label="EVIDENCE CHAIN" items={experiment.evidence_chain} color="#94A3B8" icon={Link2} expandedSections={expandedSections} toggleSection={toggleSection} />
      <CollapsibleSection sectionKey="conflicts" label="CONFLICTING EVIDENCE" items={experiment.conflicting_evidence} color="#FBBF24" icon={AlertTriangle} expandedSections={expandedSections} toggleSection={toggleSection} />
      <CollapsibleSection sectionKey="inputs" label="REQUIRED INPUTS" items={experiment.required_inputs} color="#94A3B8" icon={Package} expandedSections={expandedSections} toggleSection={toggleSection} />
      <CollapsibleSection sectionKey="controls" label="CONTROLS NEEDED" items={experiment.controls_needed} color="#94A3B8" icon={Shield} expandedSections={expandedSections} toggleSection={toggleSection} />
      <CollapsibleSection sectionKey="readouts" label="EXPECTED READOUTS" items={experiment.expected_readouts} color="#2DD4BF" icon={BarChart2} expandedSections={expandedSections} toggleSection={toggleSection} />
      <CollapsibleSection sectionKey="failures" label="KEY FAILURE MODES" items={experiment.key_failure_modes} color="#FBBF24" icon={XCircle} expandedSections={expandedSections} toggleSection={toggleSection} />

      {/* Why lower ranked */}
      {showWhyLower && experiment.why_lower_ranked && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '10px', marginTop: '4px' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#6B7280', fontStyle: 'italic', margin: 0 }}>
            Why ranked below: {experiment.why_lower_ranked}
          </p>
        </div>
      )}

      {/* Select button */}
      <div style={{ marginTop: '14px' }} onClick={(e) => e.stopPropagation()}>
        <button
          className={isSelected ? 'btn-primary' : 'btn-outline'}
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => onSelect(experiment)}
        >
          {isSelected ? '✓ Selected — Log Results to Continue' : 'Select This Experiment →'}
        </button>
      </div>
    </div>
  )
}
