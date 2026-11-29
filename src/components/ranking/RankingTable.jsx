const DATE_FORMAT = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: '2-digit',
  year: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

export default function RankingTable({ entries, highlightId }) {
  return (
    <div className="ranking">
      <table className="ranking__table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Jugador</th>
            <th scope="col">Puntaje</th>
            <th scope="col">Palabras</th>
            <th scope="col" className="ranking__date">
              Fecha
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => {
            const isNew = entry.id === highlightId
            return (
              <tr key={entry.id} className={isNew ? 'ranking__row is-new' : 'ranking__row'}>
                <td className="ranking__position">{index + 1}</td>
                <td className="ranking__name">
                  {entry.name}
                  {isNew && <span className="ranking__badge">¡Nuevo!</span>}
                </td>
                <td className="ranking__score">{entry.score}</td>
                <td>{entry.wordCount}</td>
                <td className="ranking__date">{DATE_FORMAT.format(new Date(entry.date))}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
