import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Section, { RevealWords } from './Section'
import Button from './Button'
import { ArrowDown, Heart } from './Icons'
import { config } from '../config'

/** Section 2 — a wax-sealed envelope that opens into a handwritten-style letter. */
export default function Surprise({ onContinue, continued }) {
  const [phase, setPhase] = useState('sealed') // sealed → opening → letter
  const reduce = useReducedMotion()

  const open = () => {
    if (phase !== 'sealed') return
    setPhase('opening')
    setTimeout(() => setPhase('letter'), reduce ? 50 : 1500)
  }

  const greeting = config.recipientName ? `Dear ${config.recipientName},` : 'Hey you,'
  // word-by-word timing so each paragraph starts after the previous one
  let t = 0.5
  const paragraphs = config.letter.map((p) => {
    const start = t
    t += p.split(' ').length * 0.035 + 0.35
    return { text: p, start }
  })
  const signDelay = t + 0.2

  return (
    <Section id="surprise" label="A letter for you">
      <AnimatePresence mode="wait">
        {phase !== 'letter' ? (
          <motion.div
            key="envelope"
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.5 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={open}
              aria-label="Open the envelope"
              className="group relative aspect-[3/2] w-[min(86vw,440px)] cursor-pointer [perspective:1200px]"
            >
              {/* letter peeking out */}
              <motion.div
                className="absolute inset-x-[7%] top-[8%] bottom-[8%] rounded-md bg-paper shadow-sm"
                animate={phase === 'opening' ? { y: '-38%' } : { y: 0 }}
                transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mx-auto mt-[10%] h-1 w-1/2 rounded bg-blush" />
                <div className="mx-auto mt-3 h-1 w-2/3 rounded bg-blush/70" />
              </motion.div>

              {/* envelope body */}
              <div className="absolute inset-0 overflow-hidden rounded-lg bg-[#f4e4dc] shadow-soft ring-1 ring-wine/10">
                <div className="absolute inset-0 [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)] bg-[#f0dcd2]" />
                <div className="absolute inset-0 [clip-path:polygon(0_100%,50%_48%,100%_100%)] bg-[#ecd3c8]" />
              </div>

              {/* top flap */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[58%] origin-top"
                style={{ transformStyle: 'preserve-3d' }}
                animate={phase === 'opening' ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 2 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              >
                <div className="absolute inset-0 bg-[#ead0c4] [clip-path:polygon(0_0,100%_0,50%_100%)] drop-shadow" />
              </motion.div>

              {/* wax seal */}
              <motion.span
                className="absolute top-[58%] left-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-wine text-cream shadow-[0_4px_14px_rgb(124_31_45/0.45),inset_0_-3px_6px_rgb(0_0_0/0.2)] sm:size-[4.5rem]"
                animate={phase === 'opening' ? { scale: 0, opacity: 0, rotate: 40 } : { scale: 1, opacity: 1 }}
                whileHover={phase === 'sealed' ? { scale: 1.08, rotate: -6 } : undefined}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <Heart filled className="size-7" />
              </motion.span>
            </button>

            <motion.p
              className="mt-10 font-hand text-2xl text-muted"
              animate={phase === 'sealed' ? { opacity: [0.5, 1, 0.5] } : { opacity: 0 }}
              transition={{ duration: 2.4, repeat: phase === 'sealed' ? Infinity : 0 }}
            >
              tap the seal to open
            </motion.p>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-sm bg-paper px-7 py-10 shadow-soft ring-1 ring-wine/10 sm:px-12 sm:py-14"
            aria-live="polite"
          >
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-sm border border-blush" />
            <Heart filled className="absolute -top-3 left-1/2 size-6 -translate-x-1/2 text-wine" />

            <motion.p
              className="font-hand text-3xl text-wine sm:text-4xl"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {greeting}
            </motion.p>

            <div className="mt-6 space-y-5 font-serif text-[1.3rem] leading-relaxed text-ink sm:text-[1.45rem]">
              {paragraphs.map(({ text, start }, i) => (
                <p key={i}>
                  <RevealWords text={text} delay={start} stagger={0.035} />
                </p>
              ))}
            </div>

            <motion.p
              className="mt-8 text-right font-hand text-3xl text-wine"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: signDelay, duration: 0.8 }}
            >
              — {config.senderName}
            </motion.p>

            <motion.div
              className="mt-10 flex justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: signDelay + 0.4, duration: 0.6 }}
            >
              <Button variant="secondary" onClick={onContinue} aria-expanded={continued} aria-controls="question">
                So here's my question
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </Button>
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
    </Section>
  )
}
