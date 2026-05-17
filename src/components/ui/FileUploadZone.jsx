import React, { useRef, useState } from 'react'
import { Upload, Check } from 'lucide-react'

export default function FileUploadZone({ onFileAdded, category, categoryLabel = 'File', acceptedTypes = '.txt,.csv,.tsv,.md' }) {
  const inputRef = useRef(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isReading, setIsReading] = useState(false)
  const [errorMessage, setErrorMessage] = useState(null)

  function processFile(file) {
    const allowed = acceptedTypes.split(',').map(t => t.trim().replace('.', ''))
    const ext = file.name.split('.').pop().toLowerCase()
    if (!allowed.includes(ext)) {
      setErrorMessage(`Unsupported file type. Accepted: ${acceptedTypes}`)
      return
    }
    setErrorMessage(null)
    setIsReading(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      onFileAdded({ label: file.name, content: e.target.result, category })
      setIsReading(false)
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 1500)
    }
    reader.onerror = () => {
      setErrorMessage('Could not read file.')
      setIsReading(false)
    }
    reader.readAsText(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  function handleChange(e) {
    const file = e.target.files[0]
    if (file) processFile(file)
    e.target.value = ''
  }

  const borderColor = isSuccess ? '#2DD4BF' : isDragOver ? '#2DD4BF' : 'rgba(255,255,255,0.1)'
  const bgColor = isDragOver ? 'rgba(45,212,191,0.04)' : 'transparent'

  return (
    <div>
      <input ref={inputRef} type="file" accept={acceptedTypes} onChange={handleChange} style={{ display: 'none' }} />
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${borderColor}`,
          borderRadius: '4px',
          background: bgColor,
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        {isSuccess
          ? <Check size={16} color="#2DD4BF" />
          : <Upload size={16} color="#6B7280" />
        }
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: isSuccess ? '#2DD4BF' : '#94A3B8' }}>
          {isReading ? 'Reading file...' : isSuccess ? 'File added' : `Drop or click to upload ${categoryLabel}`}
        </span>
        {!isSuccess && !isReading && (
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#4B5563' }}>
            {acceptedTypes}
          </span>
        )}
      </div>
      {errorMessage && (
        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', color: '#F87171', marginTop: '4px' }}>
          {errorMessage}
        </p>
      )}
    </div>
  )
}
