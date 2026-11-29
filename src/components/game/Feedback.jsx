export default function Feedback({ feedback }) {
  const typeClass = feedback ? `feedback--${feedback.type}` : ''

  return (
    <p id="feedback" className={`feedback ${typeClass}`} role="status" aria-live="polite">
      {feedback && (
        <>
          <span className="feedback__icon" aria-hidden="true">
            {feedback.type === 'error' ? '✕' : '✓'}
          </span>
          {feedback.text}
        </>
      )}
    </p>
  )
}
