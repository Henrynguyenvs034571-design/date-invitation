import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Button from './Button'
import { Calendar, Clock, Download, Hanger, Pin, Sparkle } from './Icons'
import { formatEvent, googleCalendarUrl, icsObjectUrl, mapsUrl } from '../lib/calendar'
import { config } from '../config'

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function Detail({ icon: Icon, label, children }) {
  return (
    <motion.div variants={item} className="flex items-start gap-4 text-left">
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-blush/60 text-wine">
        <Icon className="size-[18px]" />
      </span>
      <div>
        <dt className="text-[0.7rem] tracking-[0.25em] text-muted uppercase">{label}</dt>
        <dd className="mt-1 font-serif text-xl leading-snug text-ink sm:text-[1.35rem]">{children}</dd>
      </div>
    </motion.div>
  )
}

/** Section 4 card — the invitation itself, with working calendar links. */
export default function DateCard() {
  const d = config.date
  const when = formatEvent(d)
  const description = `${d.note}\n\n${d.timeNote ? d.timeNote + '\n' : ''}Dress code: ${d.dressCode}\n♡ ${config.senderName}`
  const gcal = googleCalendarUrl(d, description)
  const [ics, setIcs] = useState(null)
  useEffect(() => {
    const url = icsObjectUrl(d, description)
    setIcs(url)
    return () => URL.revokeObjectURL(url)
  }, [d, description])

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.09, delayChildren: 0.25 } } }}
      className="relative w-full max-w-xl rounded-[2rem] bg-paper p-2 shadow-soft ring-1 ring-wine/10"
    >
      <div className="rounded-[1.6rem] border border-blush px-6 py-10 sm:px-10 sm:py-12">
        <motion.div variants={item} className="text-center">
          <p className="flex items-center justify-center gap-2 text-[0.7rem] tracking-[0.35em] text-wine uppercase">
            <Sparkle className="size-3.5" /> You're invited <Sparkle className="size-3.5" />
          </p>
          <p className="mt-3 font-serif text-4xl text-ink italic sm:text-5xl">An evening together</p>
          <p className="mt-2 font-hand text-2xl text-muted">{d.note}</p>
        </motion.div>

        <motion.div variants={item} className="mx-auto my-8 h-px w-20 bg-wine/25" />

        <dl className="grid gap-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-7">
          <Detail icon={Calendar} label="Date">
            {when.weekday},<br />
            {when.day}
          </Detail>
          <Detail icon={Clock} label="Time">
            {when.time}
            {d.timeNote && <span className="block font-hand text-xl text-wine">{d.timeNote}</span>}
          </Detail>
          <Detail icon={Pin} label="Location">
            {d.location}
            {(d.address || d.locationNote) && (
              <span className="mt-1 block font-sans text-sm text-muted">{d.address || d.locationNote}</span>
            )}
          </Detail>
          <Detail icon={Hanger} label="Dress code">
            {d.dressCode}
          </Detail>
        </dl>

        <motion.div variants={item} className="mt-10 flex flex-col items-center gap-3">
          <Button href={gcal} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Calendar className="size-[18px]" />
            Add to Google Calendar
            <span className="sr-only">(opens in a new tab)</span>
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {ics && (
              <Button variant="quiet" href={ics} download="our-date.ics">
                <Download className="size-4" /> Apple / Outlook (.ics)
              </Button>
            )}
            {d.address && (
              <Button variant="quiet" href={mapsUrl(d)} target="_blank" rel="noopener noreferrer">
                <Pin className="size-4" /> Open in Maps
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
