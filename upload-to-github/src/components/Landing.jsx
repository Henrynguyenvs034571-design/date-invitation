import { motion } from 'framer-motion'
import Button from './Button'
import { Envelope, Sparkle } from './Icons'

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 1, ease: [0.22, 1, 0.36, 1] },
})

export default function Landing({ onOpen, opened }) {
  return (
    <section
      id="landing"
      aria-label="Welcome"
      className="relative flex min-h-svh w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.p {...rise(0.1)} className="mb-6 flex items-center gap-2 font-hand text-2xl text-wine/80 sm:text-3xl">
        <Sparkle className="size-4" /> a note, just for you <Sparkle className="size-4" />
      </motion.p>

      <motion.h1
        {...rise(0.3)}
        className="max-w-4xl font-serif text-[clamp(2.6rem,8vw,6rem)] leading-[1.02] font-normal tracking-tight text-ink"
      >
        Hey, I have a <em className="text-wine">little question</em> for you…
      </motion.h1>

      <motion.div {...rise(0.55)} className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-wine/40 to-transparent" />

      <motion.p {...rise(0.7)} className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        It'll only take a minute. Turn the music on if you like, and take your time.
      </motion.p>

      <motion.div {...rise(0.9)} className="mt-10">
        <Button onClick={onOpen} aria-controls="surprise" aria-expanded={opened}>
          <Envelope className="size-5 transition-transform duration-300 group-hover:-rotate-6" />
          Open this little surprise
        </Button>
      </motion.div>
    </section>
  )
}
