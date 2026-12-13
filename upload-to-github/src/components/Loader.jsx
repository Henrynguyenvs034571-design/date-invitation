import { motion } from 'framer-motion'
import { HeartPath } from './Icons'

/** Full-screen intro: a heart drawn in a single stroke while fonts load. */
export default function Loader() {
  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-cream"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
    >
      <svg viewBox="0 0 24 24" className="size-16 text-wine" aria-hidden>
        <motion.path
          d={HeartPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.8}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <motion.path
          d={HeartPath}
          fill="currentColor"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: 'center' }}
          transition={{ delay: 1, duration: 0.5, ease: 'backOut' }}
        />
      </svg>
      <motion.p
        className="font-hand text-2xl text-muted"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        just a moment…
      </motion.p>
    </motion.div>
  )
}
