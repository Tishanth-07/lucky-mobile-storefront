'use client'
import { useState, useEffect } from 'react'

interface ArrivalEta {
  hoursLeft: number
  minutesLeft: number
  isAvailable: boolean
}

export function useArrivalEta(): ArrivalEta {
  const [eta, setEta] = useState<ArrivalEta>({
    hoursLeft: 0,
    minutesLeft: 0,
    isAvailable: false,
  })

  useEffect(() => {
    const calculate = () => {
      const now = new Date()
      // Jaffna is UTC+5:30
      const jaffnaOffset = 5.5 * 60
      const localOffset = now.getTimezoneOffset()
      const jaffnaNow = new Date(now.getTime() + (localOffset + jaffnaOffset) * 60000)

      const day = jaffnaNow.getDay() // 0=Sun, 6=Sat
      const hours = jaffnaNow.getHours()
      const minutes = jaffnaNow.getMinutes()

      // Available Mon-Sat before 5PM (17:00)
      const isWeekday = day >= 1 && day <= 6
      const isBefore5PM = hours < 17

      if (isWeekday && isBefore5PM) {
        const remaining = (17 * 60) - (hours * 60 + minutes)
        setEta({
          hoursLeft: Math.floor(remaining / 60),
          minutesLeft: remaining % 60,
          isAvailable: true,
        })
      } else {
        setEta({ hoursLeft: 0, minutesLeft: 0, isAvailable: false })
      }
    }

    calculate()
    const interval = setInterval(calculate, 60000) // Update every minute
    return () => clearInterval(interval)
  }, [])

  return eta
}
