import { motion } from 'framer-motion'
import Section, { RevealWords } from './Section'
import Button from './Button'
import { Heart } from './Icons'

/** Section 3 — the question. Every answer is easy to give, including "no". */
export default function Invitation({ onYes, onMore, onDecline }) {
  return (
    <Section id="question" label="The question" className="text-center">
      <motion.p
        className="mb-6 text-xs tracking-[0.35em] text-wine/80 uppercase"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        The question
      </motion.p>

      <h2
        tabIndex={-1}
        className="max-w-4xl font-serif text-[clamp(2.5rem,7.5vw,5.5rem)] leading-[1.05] font-normal tracking-tight text-ink outline-none"
      >
        <RevealWords text="Would you like to go on a" delay={0.35} />{' '}
        <RevealWords text="date" delay={0.75} wordClassName="italic text-wine" />{' '}
        <RevealWords text="with me?" delay={0.85} />
      </h2>

      <motion.div
        className="mt-12 flex w-full max-w-md flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Button onClick={onYes} className="px-9">
          <Heart filled className="size-4 transition-transform duration-300 group-hover:scale-125" />
          YES, absolutely!
        </Button>
        <Button variant="secondary" onClick={onMore}>
          Maybe… tell me more
        </Button>
      </motion.div>

      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <Button variant="quiet" onClick={onDecline}>
          Not this time — and that's okay
        </Button>
      </motion.div>
    </Section>
  )
}
