export default function NextLetter({ letter }) {
  if (!letter) {
    return (
      <p id="next-letter" className="next-letter">
        <span>
          Escribí <strong>cualquier palabra</strong> para empezar la cadena
        </span>
      </p>
    )
  }

  return (
    <p id="next-letter" className="next-letter">
      <span>Tu palabra tiene que empezar con</span>
      <span className="letter-tile">{letter.toUpperCase()}</span>
    </p>
  )
}
