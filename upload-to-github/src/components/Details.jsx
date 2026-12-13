import { motion } from 'framer-motion'
import Section from './Section'
import DateCard from './DateCard'
import Button from './Button'
import { Heart } from './Icons'

/** Section 4 — reached via "Maybe… tell me more". */
export default function Details({ answered, onYes, onDecline }) {
  return (
    <Section id="details" label="The date details" className="text-center">
      <motion.h2
        tabIndex={-1}
        className="mb-3 font-serif text-[clamp(2.2rem,6vw,4rem)] leading-tight text-ink outline-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Here's what I have <em className="text-wine">in mind</em>
      </motion.h2>
      <motion.p
        className="mb-12 max-w-md text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Nothing complicated, just a lovely evening and good conversation.
      </motion.p>

      <DateCard />

      {!answered && (
        <motion.div
          className="mt-12 flex w-full max-w-md flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <Button onClick={onYes}>
            <Heart filled className="size-4 transition-transform duration-300 group-hover:scale-125" />
            That sounds lovely, I'm in
          </Button>
          <Button variant="secondary" onClick={onDecline}>
            Maybe another time
          </Button>
        </motion.div>
      )}
    </Section>
  )
}
