'use client'
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react'

interface CompareContextType {
  compareList: number[]
  addToCompare: (id: number) => void
  removeFromCompare: (id: number) => void
  clearCompare: () => void
  isInCompare: (id: number) => boolean
}

const CompareContext = createContext<CompareContextType | undefined>(undefined)

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<number[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem('lm_compare')
    if (stored) setCompareList(JSON.parse(stored) as number[])
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('lm_compare', JSON.stringify(compareList))
  }, [compareList])

  const addToCompare = useCallback((id: number) => {
    setCompareList(prev => {
      if (prev.includes(id) || prev.length >= 4) return prev
      return [...prev, id]
    })
  }, [])

  const removeFromCompare = useCallback((id: number) => {
    setCompareList(prev => prev.filter(i => i !== id))
  }, [])

  const clearCompare = useCallback(() => setCompareList([]), [])

  const isInCompare = useCallback(
    (id: number) => compareList.includes(id),
    [compareList]
  )

  return (
    <CompareContext.Provider
      value={{ compareList, addToCompare, removeFromCompare, clearCompare, isInCompare }}
    >
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used within CompareProvider')
  return ctx
}
