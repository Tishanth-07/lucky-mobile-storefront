'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [cursorType, setCursorType] = useState('default')
  const pathname = usePathname()

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  // Spring config for the trailing ring
  const springConfig = { damping: 40, stiffness: 400, mass: 0.8 }
  const ringX = useSpring(cursorX, springConfig)
  const ringY = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Hide on mobile/touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
      return
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      // Reveal cursor after first move
      if (!isVisible) setIsVisible(true)
    }
    
    // Hide native cursor only when we know we're on a pointer device
    document.body.style.cursor = 'none'

    const handleMouseOver = (e: MouseEvent) => {
      // Find closest element with data-cursor
      const target = e.target as HTMLElement
      const cursorStateEl = target.closest('[data-cursor]')
      
      if (cursorStateEl) {
        setCursorType(cursorStateEl.getAttribute('data-cursor') || 'default')
      } else {
        // Fallback checks for common elements
        const isLink = target.closest('a, button') !== null
        setCursorType(isLink ? 'link' : 'default')
      }
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleMouseOver)
    
    // Reset cursor type on route change
    setCursorType('default')

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.body.style.cursor = 'auto'
    }
  }, [cursorX, cursorY, isVisible, pathname])

  if (!isVisible) return null

  // Define states based on cursorType
  const variants = {
    default: {
      dotSize: 8,
      dotOpacity: 1,
      ringSize: 36,
      ringBorder: '1.5px solid rgba(14, 14, 14, 0.4)',
      ringBg: 'transparent',
      text: ''
    },
    link: {
      dotSize: 0,
      dotOpacity: 0,
      ringSize: 48,
      ringBorder: 'none',
      ringBg: 'rgba(14, 14, 14, 0.10)',
      text: ''
    },
    card: {
      dotSize: 0,
      dotOpacity: 0,
      ringSize: 80,
      ringBorder: '1.5px solid rgba(14, 14, 14, 0.1)',
      ringBg: 'rgba(255, 255, 255, 0.95)',
      text: 'VIEW'
    },
    whatsapp: {
      dotSize: 0,
      dotOpacity: 0,
      ringSize: 48,
      ringBorder: '1.5px solid #22C55E', // lm-green
      ringBg: 'rgba(34, 197, 94, 0.2)',
      text: ''
    },
    image: {
      dotSize: 0,
      dotOpacity: 0,
      ringSize: 60,
      ringBorder: 'none',
      ringBg: 'rgba(255, 255, 255, 0.9)',
      text: 'ZOOM'
    }
  }

  const state = variants[cursorType as keyof typeof variants] || variants.default

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block">
      {/* 1. The small leading dot (instant follow) */}
      <motion.div
        className="absolute rounded-full bg-lm-ink -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-mono font-bold text-[10px] text-lm-ink"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          width: state.dotSize,
          height: state.dotSize,
          opacity: state.dotOpacity,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      >
      </motion.div>

      {/* 2. The trailing ring (spring trailing) */}
      <motion.div
        className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-mono font-bold text-[10px] text-lm-ink tracking-wider"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: state.ringSize,
          height: state.ringSize,
          border: state.ringBorder,
          backgroundColor: state.ringBg,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      >
        {state.text && (
          <motion.span 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.1 }}
          >
            {state.text}
          </motion.span>
        )}
      </motion.div>
    </div>
  )
}
