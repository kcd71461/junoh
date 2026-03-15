import { useState, useCallback, lazy, Suspense } from 'react'
import { AudioProvider } from './contexts/AudioContext'
import { Preloader } from './components/Preloader'
import { EntryGate } from './components/EntryGate'
import { MuteButton } from './components/MuteButton'

const Section1Opening = lazy(() => import('./sections/Section1Opening'))
const Section2HighSchool = lazy(() => import('./sections/Section2HighSchool'))
const Section3Reunion = lazy(() => import('./sections/Section3Reunion'))
const Section4Living = lazy(() => import('./sections/Section4Living'))
const Section5Betrayal = lazy(() => import('./sections/Section5Betrayal'))
const Section6Truth = lazy(() => import('./sections/Section6Truth'))
const Section7Wedding = lazy(() => import('./sections/Section7Wedding'))
const Section8Credits = lazy(() => import('./sections/Section8Credits'))

function AppContent() {
  const [phase, setPhase] = useState('loading')

  const handleLoadComplete = useCallback(() => setPhase('gate'), [])
  const handleEnter = useCallback(() => setPhase('story'), [])

  if (phase === 'loading') {
    return <Preloader onComplete={handleLoadComplete} />
  }

  if (phase === 'gate') {
    return <EntryGate onEnter={handleEnter} />
  }

  return (
    <>
      <MuteButton />
      <main>
        <Suspense fallback={null}>
          <Section1Opening />
          <Section2HighSchool />
          <Section3Reunion />
          <Section4Living />
          <Section5Betrayal />
          <Section6Truth />
          <Section7Wedding />
          <Section8Credits />
        </Suspense>
      </main>
    </>
  )
}

export default function App() {
  return (
    <AudioProvider>
      <AppContent />
    </AudioProvider>
  )
}
