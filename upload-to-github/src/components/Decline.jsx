import { motion } from 'framer-motion'
import Section from './Section'
import Button from './Button'
import { Flower } from './Icons'
import { config } from '../config'

/** A gentle, no-pressure response to "not this time". */
export default function Decline({ onReconsider }) {
  return (
    <Section id="decline" label="Thank you" className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-8 text-wine/70"
      >
        <Flower className="size-12" />
      </motion.div>
      <motion.h2
        tabIndex={-1}
        className="max-w-2xl font-serif text-[clamp(2rem,5.5vw,3.5rem)] leading-tight text-ink outline-none"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        {config.declineMessage}
      </motion.h2>
      <motion.p
        className="mt-6 font-hand text-3xl text-wine"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        — {config.senderName}
      </motion.p>
      <motion.div className="mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        <Button variant="quiet" onClick={onReconsider}>
          Wait, take me back to the question
        </Button>
      </motion.div>
    </Section>
  )
}
