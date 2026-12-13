import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Background from './components/Background'
import Loader from './components/Loader'
import MusicToggle from './components/MusicToggle'
import Landing from './components/Landing'
import Surprise from './components/Surprise'
import Invitation from './components/Invitation'
import Details from './components/Details'
import Final from './components/Final'
import Decline from './components/Decline'

const MIN_LOADER_MS = 1500
const MAX_LOADER_MS = 3500

function useIntroLoader() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const started = performance.now()
    let done = false
    const finish = () => {
      if (done) return
      done = true
      const wait = Math.max(0, MIN_LOADER_MS - (performance.now() - started))
      setTimeout(() => setLoading(false), wait)
    }
    document.fonts?.ready.then(finish)
    const fallback = setTimeout(finish, MAX_LOADER_MS)
    return () => clearTimeout(fallback)
  }, [])
  return loading
}

/** Smooth-scroll to a section once it has rendered, then move focus to its heading. */
function useScrollTo() {
  const [target, setTarget] = useState(null)
  useEffect(() => {
    if (!target) return
    const id = requestAnimationFrame(() => {
      const el = document.getElementById(target.id)
      if (!el) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      el.querySelector('h2[tabindex="-1"]')?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(id)
  }, [target])
  return useCallback((id) => setTarget({ id, at: Date.now() }), [])
}

export default function App() {
  const loading = useIntroLoader()
  const scrollTo = useScrollTo()

  const [opened, setOpened] = useState(false)
  const [letterRead, setLetterRead] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [answer, setAnswer] = useState(null) // null | 'yes' | 'declined'

  const go = (id, update) => {
    update?.()
    scrollTo(id)
  }

  const handlers = {
    open: () => go('surprise', () => setOpened(true)),
    continue: () => go('question', () => setLetterRead(true)),
    more: () => go('details', () => setShowDetails(true)),
    yes: () => go('final', () => setAnswer('yes')),
    decline: () => go('decline', () => setAnswer('declined')),
    reconsider: () => go('question', () => setAnswer(null)),
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-svh overflow-x-clip">
        <Background />

        <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

        {!loading && (
          <>
            <MusicToggle />
            <main>
              <Landing onOpen={handlers.open} opened={opened} />
              {opened && <Surprise onContinue={handlers.continue} continued={letterRead} />}
              {letterRead && (
                <Invitation onYes={handlers.yes} onMore={handlers.more} onDecline={handlers.decline} />
              )}
              {showDetails && (
                <Details answered={answer === 'yes'} onYes={handlers.yes} onDecline={handlers.decline} />
              )}
              {answer === 'yes' && <Final showCard={!showDetails} />}
              {answer === 'declined' && <Decline onReconsider={handlers.reconsider} />}
            </main>
            <footer className="pb-8 text-center font-hand text-xl text-muted/70">made with ♡, just for you</footer>
          </>
        )}
      </div>
    </MotionConfig>
  )
}
