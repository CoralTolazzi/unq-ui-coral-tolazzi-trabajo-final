// El mensaje queda fijo (no es un toast que desaparece) hasta que el jugador vuelve a escribir.
// aria-live hace que los lectores de pantalla lo anuncien cuando cambia.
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
