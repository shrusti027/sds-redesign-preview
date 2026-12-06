import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/utils'

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface MaskedLineRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** Motion-Primitives-style masked line reveal with reduced-motion fallback. */
export function MaskedLineReveal({
  children,
  delay = 0,
  className,
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, delay, ease: SDS_EASE }}
      >
        {children}
      </motion.div>
    </div>
  )
}

interface EditorialRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/** Calm vertical entrance (32px) for sections and editorial compositions. */
export function EditorialReveal({
  children,
  delay = 0,
  className,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: SDS_EASE }}
    >
      {children}
    </motion.div>
  )
}

interface ScrollWordRevealProps {
  text: string
  highlightWord?: string
  className?: string
}

/**
 * Word-by-word tagline reveal activated via IntersectionObserver (no unthrottled scroll listeners).
 * Starts at ~28% ink opacity and settles into full Forest Ink in reading order.
 */
export function ScrollWordReveal({
  text,
  highlightWord,
  className,
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const prefersReduced = useReducedMotion()
  const [revealedCount, setRevealedCount] = useState(0)
  const words = text.split(' ')

  useEffect(() => {
    if (prefersReduced) return
    const el = containerRef.current
    if (!el) return

    let timer: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          let i = 0
          const step = () => {
            i += 1
            setRevealedCount(i)
            if (i < words.length) {
              timer = window.setTimeout(step, 55)
            }
          }
          step()
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timer) window.clearTimeout(timer)
    }
  }, [prefersReduced, words.length])

  return (
    <p
      ref={containerRef}
      className={cn(
        'font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-[-0.02em]',
        className
      )}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?—]/g, '').toLowerCase()
        const isHighlight =
          highlightWord && clean === highlightWord.toLowerCase()
        const isVisible = prefersReduced || idx < revealedCount

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block mr-[0.26em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isVisible ? 1 : 0.26,
              color: isHighlight && isVisible ? '#A65D48' : '#30332D',
            }}
          >
            {word}
          </span>
        )
      })}
    </p>
  )
}
