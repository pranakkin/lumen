import React, { useState, useEffect } from 'react'

export default function LoadingScanner({ messages = ['Processing...'], intervalMs = 2200 }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [messages, intervalMs])

  return (
    <div
      className="scan-container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 32px',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: '#2DD4BF',
          marginBottom: '16px',
          animation: 'nodePulse 1.5s ease-in-out infinite',
        }}
      />
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          color: '#2DD4BF',
          marginBottom: '12px',
          textAlign: 'center',
        }}
      >
        {messages[currentIndex]}
      </span>
      <div style={{ display: 'flex', gap: '6px' }}>
        {messages.map((_, i) => (
          <div
            key={i}
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: i === currentIndex ? '#2DD4BF' : '#4B5563',
              transition: 'background 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}
