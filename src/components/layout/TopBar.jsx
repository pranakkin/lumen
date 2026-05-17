import React, { useState, useEffect, useRef } from 'react'
import { Pencil } from 'lucide-react'
import LumenLogo from './LumenLogo'

export default function TopBar({ projectName, onProjectNameChange, leftAction, rightAction }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(projectName)
  const [hovering, setHovering] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    setDraft(projectName)
  }, [projectName])

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  function commitEdit() {
    setEditing(false)
    if (draft.trim() && draft.trim() !== projectName) {
      onProjectNameChange(draft.trim())
    } else {
      setDraft(projectName)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setDraft(projectName)
      setEditing(false)
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '56px',
        background: '#0F1117',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        zIndex: 100,
      }}
    >
      {/* Left */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        {leftAction ? leftAction : <LumenLogo />}
      </div>

      {/* Center — editable project name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '13px',
              fontWeight: 500,
              color: '#F1F5F9',
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid #2DD4BF',
              outline: 'none',
              maxWidth: '320px',
              padding: '2px 4px',
            }}
          />
        ) : (
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onClick={() => setEditing(true)}
          >
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '13px',
                fontWeight: 500,
                color: '#F1F5F9',
                maxWidth: '320px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {projectName}
            </span>
            {hovering && <Pencil size={12} color="#6B7280" />}
          </div>
        )}
      </div>

      {/* Right */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        {rightAction}
      </div>
    </div>
  )
}
