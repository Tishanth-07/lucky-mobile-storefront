'use client'

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  let hideTimeout: NodeJS.Timeout

  useEffect(() => {
    const updateProgress = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollY = window.scrollY

      // Calculate percentage
      const totalScrollable = documentHeight - windowHeight
      if (totalScrollable > 0) {
        const perc = (scrollY / totalScrollable) * 100
        setProgress(Math.min(100, Math.max(0, perc)))
        
        // Only visible when scrolled down a bit
        if (scrollY > 100) {
          setIsVisible(true)
          
          // Clear timeout and start a new one to fade out
          clearTimeout(hideTimeout)
          hideTimeout = setTimeout(() => {
            setIsVisible(false)
          }, 1500)
        } else {
          setIsVisible(false)
        }
      }
    }

    // High frequency update for scroll progress 
    window.addEventListener('scroll', updateProgress, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', updateProgress)
      clearTimeout(hideTimeout)
    }
  }, [])

  return (
    <div 
      className="fixed top-0 left-0 h-[1.5px] bg-lm-accent z-[9999] transition-all duration-300 pointer-events-none"
      style={{
        width: `${progress}%`,
        opacity: isVisible ? 1 : 0,
        // The width transition specifically uses a linear transition as dictated by prompt for Fast updates
        transitionProperty: 'width, opacity',
        transitionDuration: '50ms, 300ms',
        transitionTimingFunction: 'linear'
      }}
    />
  )
}
