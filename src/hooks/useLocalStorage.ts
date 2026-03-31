'use client'
import { useState, useEffect } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const item = window.localStorage.getItem(key)
      if (item) setStoredValue(JSON.parse(item) as T)
    } catch {
      // Ignore read errors
    }
  }, [key])

  const setValue = (value: T | ((val: T) => T)) => {
    if (typeof window === 'undefined') return
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch {
      // Ignore write errors
    }
  }

  return [storedValue, setValue] as const
}
