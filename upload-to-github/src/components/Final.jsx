import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Section, { RevealWords } from './Section'
import DateCard from './DateCard'
import { Heart, Sparkle, Flower } from './Icons'
import { config } from '../config'

const COLORS = ['text-wine', 'text-rose', 'text-wine/70', 'text-[#d98c84]']
const SHAPES = [Heart, Heart, Sparkle, Flower]

/** A burst of hearts, sparkles and petals from the center, then a slow drift of petals. */
function Celebration() {
  const reduce = useReducedMotion()
  const burst = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * Math.PI * 2 + Math.random() * 0.3
        const dist = 140 + Math.random() * 260
        return {
          Icon: SHAPES[i % SHAPES.length],
          color: COLORS[i % COLORS.length],
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist * 0.8,
          size: 12 + Math.random() * 16,
          rotate: Math.random() * 360 - 180,
          delay: Math.random() * 0.25,
        }
      }),
    [],
  )
  const fall = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        Icon: SHAPES[i % SHAPES.length],
        color: COLORS[i % COLORS.length],
        left: `${Math.random() * 100}%`,
        size: 10 + Math.random() * 12,
        duration: 7 + Math.random() * 6,
        delay: 1 + Math.random() * 6,
        sway: (Math.random() - 0.5) * 120,
      })),
    [],
  )
  if (reduce) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute top-[30%] left-1/2">
        {burst.map(({ Icon, color, x, y, size, rotate, delay }, i) => (
          <motion.span
            key={i}
            className={`absolute ${color}`}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{ x, y: [0, y, y + 120], scale: [0, 1.2, 1], opacity: [1, 1, 0], rotate }}
            transition={{ duration: 2.6, delay, ease: [0.16, 1, 0.3, 1], times: [0, 0.5, 1] }}
          >
            <Icon filled style={{ width: size, height: size }} />
          </motion.span>
        ))}
      </div>
      {fall.map(({ Icon, color, left, size, duration, delay, sway }, i) => (
        <motion.span
          key={i}
          className={`absolute -top-8 ${color}`}
          style={{ left, opacity: 0.55 }}
          animate={{ y: ['0vh', '120vh'], x: [0, sway, 0], rotate: [0, 180] }}
          transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
        >
          <Icon filled style={{ width: size, height: size }} />
        </motion.span>
      ))}
    </div>
  )
}

/** Section 5 — she said yes. */
export default function Final({ showCard }) {
  return (
    <Section id="final" label="We have a date" className="overflow-hidden text-center">
      <Celebration />

      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.1 }}
        className="mb-8 grid size-20 place-items-center rounded-full bg-wine text-cream shadow-soft"
      >
        <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
          <Heart filled className="size-9" />
        </motion.span>
      </motion.div>

      <h2
        tabIndex={-1}
        aria-live="polite"
        className="relative max-w-3xl font-serif text-[clamp(2.4rem,7vw,5rem)] leading-[1.05] text-ink outline-none"
      >
        <RevealWords text="Well, looks like we" delay={0.4} />{' '}
        <RevealWords text="have a date!" delay={0.7} wordClassName="italic text-wine" />{' '}
        <RevealWords text="♡" delay={1.0} wordClassName="text-wine" />
      </h2>

      <motion.p
        className="relative mt-8 max-w-xl font-serif text-xl leading-relaxed text-ink/80 italic sm:text-2xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        {config.finalMessage}
      </motion.p>
      <motion.p
        className="relative mt-4 font-hand text-3xl text-wine"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 0.8 }}
      >
        — {config.senderName}
      </motion.p>

      {showCard && (
        <div className="relative mt-16 flex w-full justify-center">
          <DateCard />
        </div>
      )}
    </Section>
  )
}
