import { useEffect, useState } from 'react'

const TICK_MS = 200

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
