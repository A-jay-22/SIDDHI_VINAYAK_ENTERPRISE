import { useEffect } from 'react'
import Card from './componant/Card'
import HomePage from './componant/HomePage'
import About from './componant/About'
import Services from './componant/Services'
import Specifications from './componant/Specifications'
import Partners from './componant/Partners'
import Form from './componant/Form'
import Contanct from './componant/Contanct'
import Footer from './componant/Footer'

const App = () => {
  useEffect(() => {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <HomePage />
      <div data-reveal><Card /></div>
      <div data-reveal><About /></div>
      <div data-reveal><Services /></div>
      <div data-reveal><Contanct /></div>
      <div data-reveal><Specifications /></div>
      <div data-reveal><Partners /></div>
      <div data-reveal><Form /></div>
      <div data-reveal><Footer /></div>
    </div>
  )
}

export default App
