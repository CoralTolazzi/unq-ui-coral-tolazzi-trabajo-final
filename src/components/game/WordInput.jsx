import { useRef, useState } from 'react'

export default function WordInput({ onSubmit, onType, isValidating }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)
  const canSubmit = text.trim() !== '' && !isValidating

  const handleChange = (event) => {
    setText(event.target.value)
    onType()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!canSubmit) return

    const accepted = await onSubmit(text)
    if (accepted) {
      setText('')
      inputRef.current?.focus()
    } else {
      // No borramos lo que escribió: lo seleccionamos para que pueda corregirlo o pisarlo
      inputRef.current?.select()
    }
  }

  return (
    <form className="word-input" onSubmit={handleSubmit}>
      <label htmlFor="word" className="sr-only">
        Tu palabra
      </label>
      <input
        id="word"
        ref={inputRef}
        className="word-input__field"
        value={text}
        onChange={handleChange}
        readOnly={isValidating}
        aria-describedby="next-letter feedback"
        placeholder="Escribí acá…"
        maxLength={30}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="send"
        autoFocus
      />
      <button type="submit" className="btn btn--dark" disabled={!canSubmit}>
        {isValidating ? 'Validando…' : 'Enviar'}
      </button>
    </form>
  )
}
