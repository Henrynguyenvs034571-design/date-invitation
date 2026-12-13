import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MusicBox } from '../lib/musicBox'
import { config } from '../config'

/** Background music — OFF by default; only starts after an explicit tap. */
export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const player = useRef(null)

  useEffect(() => () => player.current?.stop(), [])

  const toggle = async () => {
    if (!player.current) {
      if (config.musicSrc) {
        const audio = new Audio(config.musicSrc)
        audio.loop = true
        audio.volume = 0.5
        player.current = { start: () => audio.play(), stop: () => audio.pause() }
      } else {
        player.current = new MusicBox()
      }
    }
    if (playing) {
      player.current.stop()
      setPlaying(false)
    } else {
      try {
        await player.current.start()
        setPlaying(true)
      } catch (err) {
        console.warn('Could not start music', err)
      }
    }
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Pause music' : 'Play music'}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-40 flex h-11 cursor-pointer items-center gap-2 rounded-full bg-paper/80 px-4 text-wine shadow-card ring-1 ring-wine/15 backdrop-blur-md transition-colors hover:bg-paper sm:right-6"
    >
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0.55, 1, 0.7, 0.9].map((h, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-current"
            style={{ height: '100%', originY: 1 }}
            animate={playing ? { scaleY: [h * 0.4, h, h * 0.3, h * 0.8] } : { scaleY: 0.25 }}
            transition={playing ? { duration: 1.1 + i * 0.15, repeat: Infinity, repeatType: 'mirror' } : { duration: 0.3 }}
          />
        ))}
      </span>
      <span className="text-xs tracking-[0.15em] uppercase">{playing ? 'Music on' : 'Music off'}</span>
    </motion.button>
  )
}
