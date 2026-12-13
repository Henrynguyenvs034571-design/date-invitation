import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkle, Flower } from './Icons'

const SHAPES = [Heart, Sparkle, Flower, Heart, Sparkle]

/** Fixed, decorative backdrop: drifting blush light + floating line-art motifs. */
export default function Background() {
  const reduce = useReducedMotion()
  const items = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        Icon: SHAPES[i % SHAPES.length],
        left: `${(i * 61 + 7) % 100}%`,
        size: 10 + ((i * 7) % 4) * 5,
        duration: 22 + ((i * 13) % 18),
        delay: -((i * 3.7) % 30),
        drift: ((i % 2 ? 1 : -1) * (20 + ((i * 11) % 40))),
        opacity: 0.18 + ((i * 5) % 4) * 0.07,
      })),
    [],
  )

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* soft light blooms */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(243_217_212/0.9),transparent_60%)] blur-2xl"
        animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-1/4 -bottom-1/4 size-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(232_180_173/0.45),transparent_60%)] blur-2xl"
        animate={reduce ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(251_246_239/0.7))]" />

      {/* floating motifs */}
      {!reduce &&
        items.map(({ Icon, left, size, duration, delay, drift, opacity }, i) => (
          <motion.div
            key={i}
            className="absolute top-full text-wine"
            style={{ left, opacity }}
            animate={{ y: ['0vh', '-115vh'], x: [0, drift, 0], rotate: [0, drift / 2, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          >
            <Icon style={{ width: size, height: size }} />
          </motion.div>
        ))}
    </div>
  )
}
