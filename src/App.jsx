import { useCallback, useEffect, useState } from 'react'
import Card from './componant/Card'
import HomePage from './componant/HomePage'
import About from './componant/About'
import Services from './componant/Services'
import Specifications from './componant/Specifications'
import Partners from './componant/Partners'
import Form from './componant/Form'
import Contanct from './componant/Contanct'
import Footer from './componant/Footer'
import PageLoader from './componant/PageLoader'
import {
  PageNavigationSweep,
  ScrollProgressBar,
  ScrollToTopButton,
  SectionIndicator,
} from './componant/ScrollEffects'

const App = () => {
  const [homeReady, setHomeReady] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const handleFadeStart = useCallback(() => {
    setHomeReady(true)
  }, [])

  useEffect(() => {
    if (!homeReady) return undefined

    const elements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [homeReady])

  return (
    <div className="min-h-screen overflow-x-clip">
      <PageLoader onFadeStart={handleFadeStart} />
      <ScrollProgressBar />
      <PageNavigationSweep />
      <SectionIndicator />
      <HomePage isPageReady={homeReady} />
      <Card />
      <About />
      <Services />
      <Contanct />
      <Specifications />
      <Partners />
      <Form />
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}

export default App
