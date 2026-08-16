// src/components/CookingModal.jsx
import { useState, useEffect, useRef, useCallback } from 'react'
import './CookingModal.css'

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function CookingModal({ recipe, onClose }) {
  const { title, ingredients, instructions, cookTime, imageUrl } = recipe
  const totalSeconds = cookTime * 60

  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return
    intervalRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  const handleStart = () => { if (secondsLeft > 0) setIsRunning(true) }
  const handlePause = () => setIsRunning(false)
  const handleReset = () => { setIsRunning(false); setSecondsLeft(totalSeconds) }

  const isFinished = secondsLeft === 0
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100

  const handleKeyDown = useCallback(e => { if (e.key === 'Escape') onClose() }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  const handleOverlayClick = e => { if (e.target === e.currentTarget) onClose() }

  return (
    <div className="cooking-modal-overlay" onClick={handleOverlayClick}>
      <div className="cooking-modal" role="dialog" aria-modal="true" aria-labelledby="cooking-modal-title" ref={dialogRef} tabIndex={-1}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <i className="bi bi-x-lg"></i>
        </button>

        {imageUrl ? (
          <div className="modal-hero-image">
            <img src={imageUrl} alt={title} />
          </div>
        ) : (
          <div className="modal-hero-placeholder">
            <i className="bi bi-egg-fried"></i>
          </div>
        )}

        <h2 id="cooking-modal-title">{title}</h2>

        <div className="timer-section">
          <div className={`timer-ring ${isFinished ? 'finished' : ''}`}>
            <svg viewBox="0 0 100 100">
              <circle className="timer-track" cx="50" cy="50" r="45" />
              <circle
                className="timer-progress"
                cx="50" cy="50" r="45"
                style={{ strokeDasharray: 283, strokeDashoffset: 283 - (283 * progress) / 100 }}
              />
            </svg>
            <span className="timer-display">
              {isFinished ? <i className="bi bi-check-lg"></i> : formatTime(secondsLeft)}
            </span>
          </div>

          {isFinished && <p className="timer-done-label">Time's up!</p>}

          <div className="timer-controls">
            {!isRunning ? (
              <button className="timer-btn start" onClick={handleStart} disabled={isFinished}>
                <i className="bi bi-play-fill"></i> Start Timer
              </button>
            ) : (
              <button className="timer-btn pause" onClick={handlePause}>
                <i className="bi bi-pause-fill"></i> Pause
              </button>
            )}
            <button className="timer-btn reset" onClick={handleReset}>
              <i className="bi bi-arrow-counterclockwise"></i> Reset Timer
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3><i className="bi bi-basket me-2"></i>Ingredients</h3>
            <ul>{ingredients.map((ing, i) => <li key={i}>{ing}</li>)}</ul>
          </div>
          {instructions && (
            <div className="modal-section">
              <h3><i className="bi bi-journal-text me-2"></i>Instructions</h3>
              <p>{instructions}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CookingModal