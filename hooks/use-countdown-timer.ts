"use client"

import { useState, useEffect } from "react"

export function useCountdownTimer() {
  const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0 })

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date()
      const dayOfMonth = now.getDate()

      // Ciclo: quando chegar no dia 3, volta para 9 dias
      const cycleDay = dayOfMonth % 7

      let daysRemaining
      if (cycleDay <= 2) {
        daysRemaining = 3 + (2 - cycleDay)
      } else {
        daysRemaining = 9 - (cycleDay - 3)
      }

      daysRemaining = Math.max(3, Math.min(9, daysRemaining))

      const hours = 23 - now.getHours()
      const minutes = 59 - now.getMinutes()

      setTimeRemaining({
        days: daysRemaining,
        hours,
        minutes,
      })
    }

    calculateTimeRemaining()

    const interval = setInterval(calculateTimeRemaining, 1000 * 60)

    return () => clearInterval(interval)
  }, [])

  return timeRemaining
}
