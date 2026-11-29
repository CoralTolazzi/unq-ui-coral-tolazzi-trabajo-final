import { useEffect, useState } from 'react'

const TICK_MS = 200

// Cuenta regresiva hasta `deadline` (un timestamp en milisegundos).
// - Con deadline en null el reloj está frenado y muestra el tiempo completo.
// - Cada vez que cambia el deadline (palabra válida) el intervalo se reinicia.
// - Al llegar a 0 llama una única vez a onFinish.
// - Con isOnHold en true el reloj sigue bajando, pero no termina: espera a que
//   se resuelva lo pendiente (por ejemplo, una palabra que se mandó a tiempo
//   y la API todavía está validando).
// Usar un deadline en vez de "restar 1 por segundo" evita que el reloj se atrase.
export function useCountdown(deadline, durationMs, onFinish, isOnHold = false) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (deadline === null) return undefined

    const intervalId = setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (!isOnHold && current >= deadline) {
        clearInterval(intervalId)
        onFinish()
      }
    }, TICK_MS)

    return () => clearInterval(intervalId)
  }, [deadline, onFinish, isOnHold])

  if (deadline === null) return durationMs
  return Math.min(Math.max(deadline - now, 0), durationMs)
}
