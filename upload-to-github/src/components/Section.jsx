import { motion } from 'framer-motion'

/** Full-height, centered section that fades in when it is first rendered. */
export default function Section({ id, label, className = '', children }) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative flex min-h-svh w-full scroll-mt-0 flex-col items-center justify-center px-5 py-24 sm:px-8 ${className}`}
    >
      {children}
    </motion.section>
  )
}

/** Splits text into words that rise in one after another. */
export function RevealWords({ text, delay = 0, stagger = 0.06, className = '', wordClassName = '' }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className={`inline-block whitespace-pre ${wordClassName}`}
            initial={{ opacity: 0, y: '0.4em', filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: delay + i * stagger, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {w + (i < words.length - 1 ? ' ' : '')}
          </motion.span>
        ))}
      </span>
    </span>
  )
}
