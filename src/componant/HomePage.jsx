import { useEffect, useRef, useState } from 'react'
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaLinkedinIn, FaChevronDown, FaIndustry, FaListUl, FaCogs } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import heroBeads from '../assets/hero-beads.png'
import { AnimatedWords } from './AnimatedText'
import InteractiveCard from './InteractiveCard'
import { navigateToSection } from '../utils/navigation'

const LogoMark = () => (
  <svg
    className="h-[46px] w-[46px] shrink-0 transition-transform duration-500 group-hover:scale-105 sm:h-[52px] sm:w-[52px] lg:h-[68px] lg:w-[68px]"
    viewBox="0 0 74 74"
    aria-hidden="true"
  >
    <g fill="#27848b">
      <circle cx="36" cy="8" r="4"/><circle cx="20" cy="15" r="5"/><circle cx="53" cy="16" r="4"/>
      <circle cx="10" cy="29" r="4"/><circle cx="28" cy="29" r="7"/><circle cx="49" cy="31" r="7"/>
      <circle cx="64" cy="29" r="4"/><circle cx="16" cy="46" r="6"/><circle cx="37" cy="46" r="5"/>
      <circle cx="58" cy="46" r="5"/><circle cx="27" cy="61" r="4"/><circle cx="48" cy="61" r="4"/>
    </g>
    <g fill="#9a9da1">
      <circle cx="35" cy="18" r="3"/><circle cx="60" cy="56" r="3"/><circle cx="8" cy="57" r="3"/>
      <circle cx="67" cy="43" r="3"/><circle cx="20" cy="67" r="3"/>
    </g>
  </svg>
)

const featureCards = [
  {
    icon: 'factory',
    title: 'YOUR INDUSTRY',
    text: 'We know the specific requirements and processes of your industry. After all, we not only sell products, but also application technical solutions that will bring you innovation.',
  },
  {
    icon: 'list',
    title: 'OUR SOLUTIONS',
    text: 'Find technologies from leading brand manufacturers including adhesives, electrical plating compounds, composite and tooling material for all your manufacturing needs.',
  },
  {
    icon: 'gear',
    title: 'OUR SERVICES',
    text: 'As a competence center, we combine many years of experience with raw materials and in-depth application knowledge to support your innovation.',
  },
]

const navItems = [
  ['HOME', '#home'],
  ['COMPANY', '#about'],
  ['DIVISION', '#divisions'],
  ['VENDOR REGISTRATION', '#partners'],
  ['SHE POLICY', '#services'],
  ['GALLERY', '#partners'],
  ['CAREER', '#about'],
  ['CONTACT', '#partners'],
]

const FeatureIcon = ({ type }) => {
  if (type === 'factory') {
    return <FaIndustry aria-hidden="true" />
  }
  if (type === 'list') {
    return <FaListUl aria-hidden="true" />
  }
  return <FaCogs aria-hidden="true" />
}

const HomePage = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState('HOME')
  const [isPageReady, setIsPageReady] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const heroParallaxRef = useRef(null)

  useEffect(() => {
    if (isPageReady) return undefined
    const rafId = window.requestAnimationFrame(() => {
      setIsPageReady(true)
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [isPageReady])

  useEffect(() => {
    let rafId = 0

    const updateOnScroll = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 24)

      if (heroParallaxRef.current) {
        const shift = Math.min(scrollY * 0.12, 36)
        heroParallaxRef.current.style.transform = `translate3d(0, ${shift}px, 0)`
      }

      const sectionMap = [
        { id: '#home', label: 'HOME' },
        { id: '#divisions', label: 'DIVISION' },
        { id: '#about', label: 'COMPANY' },
        { id: '#services', label: 'SHE POLICY' },
        { id: '#partners', label: 'CONTACT' },
      ]

      const scrollOffset = scrollY + 210
      let matched = 'HOME'
      for (const item of sectionMap) {
        const el = document.querySelector(item.id)
        if (el && el.offsetTop <= scrollOffset) {
          matched = item.label
        }
      }
      setActiveNav(matched)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll)
      }
    }

    updateOnScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const handleNavClick = (event, label, href) => {
    event.preventDefault()
    setActiveNav(label)
    setMenuOpen(false)
    navigateToSection(href)
  }

  return (
    <div className="pt-[104px] sm:pt-[114px] lg:pt-[132px]">
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isPageReady ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        }`}
      >
        <div className="h-[34px] bg-[#1b6874] text-white sm:h-[36px] lg:h-[38px]">
          <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-4 sm:px-[18px] lg:px-6">
            <div className="flex items-center gap-3 sm:gap-6">
              <a
                className="flex items-center gap-2 text-[9.5px] font-semibold no-underline transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb] sm:text-[11px]"
                href="tel:+919824548916"
              >
                <FaPhoneAlt className="h-[15px] w-[15px]" aria-hidden="true" />
                <span>+91 98245 48916</span>
              </a>
              <a
                className="hidden items-center gap-2 text-[11px] font-semibold no-underline transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb] sm:flex"
                href="mailto:info@siddhivinayakind80.com"
              >
                <FaEnvelope className="h-[15px] w-[15px]" aria-hidden="true" />
                <span>info@siddhivinayakind80.com</span>
              </a>
            </div>
            <div className="flex items-center gap-3 sm:gap-5" aria-label="Social media">
              <a href="#" aria-label="Facebook" className="text-[15px] font-bold no-underline transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb]"><FaFacebookF className="h-[15px] w-[15px]" /></a>
              <a href="#" aria-label="LinkedIn" className="text-[15px] font-bold no-underline transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb]"><FaLinkedinIn className="h-[15px] w-[15px]" /></a>
              <a className="hidden transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb] sm:block" href="#" aria-label="X"><FaXTwitter className="h-[15px] w-[15px]" /></a>
              <a className="hidden transition duration-300 hover:-translate-y-0.5 hover:text-[#bfeceb] sm:block" href="#" aria-label="Social network">✿</a>
            </div>
          </div>
        </div>

        <nav
          className={`relative z-40 h-[70px] backdrop-blur-md transition-all duration-300 sm:h-[78px] lg:h-[94px] ${
            scrolled
              ? 'bg-white/95 shadow-[0_8px_28px_rgba(12,35,44,0.1)]'
              : 'bg-white/98 shadow-[0_2px_10px_rgba(0,0,0,.06)]'
          }`}
          aria-label="Main navigation"
        >
          <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-4 sm:px-[18px] lg:px-6">
            <a
              className="group flex min-w-0 items-center text-inherit no-underline lg:min-w-[245px]"
              href="#home"
              onClick={(event) => handleNavClick(event, 'HOME', '#home')}
              aria-label="Siddhi Vinayak Enterprise"
            >
              <LogoMark />
              <span className="ml-[2px] flex flex-col leading-none">
                <span className="font-[Montserrat] text-[11.5px] tracking-[-.5px] sm:text-[13px] lg:text-[18px]">
                  <strong className="text-[#1a6873]">SIDDHI</strong>{' '}
                  <em className="not-italic text-[#16818a]">VINAYAK</em>
                </span>
                <span className="ml-[2px] font-[Montserrat] text-[7px] font-extrabold tracking-[2.8px] text-[#12717b] sm:text-[8px] lg:text-[11px] lg:tracking-[3.7px]">ENTERPRISE</span>
                <span className="mt-[3px] text-center text-[4.5px] font-bold tracking-[1.7px] text-[#777] lg:text-[5.5px]">QUALITY BEYOND EXPECTATION</span>
              </span>
            </a>

            <button className="flex h-[38px] w-[38px] flex-col justify-around p-2 md:hidden" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <span className={`h-[2px] w-[22px] bg-[#1b6874] transition-transform duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`h-[2px] w-[22px] bg-[#1b6874] transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-[2px] w-[22px] bg-[#1b6874] transition-transform duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </button>

            <div className={`${menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0 md:opacity-100'} absolute left-0 right-0 top-full overflow-hidden bg-white shadow-[0_12px_20px_rgba(0,0,0,.12)] transition-all duration-300 md:relative md:left-auto md:right-auto md:top-auto md:flex md:max-h-none md:items-center md:gap-[13px] md:overflow-visible md:bg-transparent md:shadow-none lg:gap-[25px]`}>
              {navItems.map(([label, href], index) => {
                const isActive = activeNav === label
                return (
                  <a
                    key={label}
                    className={`group relative flex h-[48px] items-center justify-between border-t border-[#edf0f0] px-5 font-[Montserrat] text-[11px] font-extrabold no-underline transition-colors duration-300 md:h-auto md:border-0 md:px-0 md:py-1.5 md:text-[9.5px] md:font-extrabold lg:text-[11px] ${
                      isActive ? 'text-[#087c83]' : 'text-[#17181b] hover:text-[#087c83]'
                    }`}
                    style={{
                      transitionDelay: menuOpen ? `${index * 28}ms` : '0ms',
                    }}
                    href={href}
                    onClick={(event) => handleNavClick(event, label, href)}
                  >
                    <span className="flex items-center">
                      {label}
                      {(label === 'COMPANY' || label === 'DIVISION') && (
                        <FaChevronDown className="ml-1 h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 hidden h-[2px] w-full origin-left rounded-full bg-[#087c83] transition-transform duration-300 md:block ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative h-[220px] scroll-mt-[132px] overflow-hidden bg-[#17202d] sm:h-[330px] lg:h-[374px]" id="home">
          <div
            ref={heroParallaxRef}
            className="absolute inset-x-0 -bottom-10 -top-10 will-change-transform"
          >
            <img
              className={`h-full w-full object-cover object-center transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isPageReady ? 'animate-hero-ken-burns scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
              src={heroBeads}
              alt="Colorful industrial beads"
              fetchPriority="high"
            />
          </div>
          {isPageReady && (
            <div
              aria-hidden="true"
              className="animate-hero-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,18,24,.12),transparent_16%,transparent_84%,rgba(5,18,24,.16))]" />
        </section>

        <section className="grid min-h-[300px] scroll-mt-[132px] grid-cols-1 md:grid-cols-3" id="company">
          {featureCards.map((card, index) => (
            <div
              key={card.title}
              className={`flex transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isPageReady ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
              }`}
              style={{
                transitionDelay: isPageReady ? `${index * 110}ms` : '0ms',
              }}
            >
              <InteractiveCard
                maxTilt={1.8}
                spotlightColor="rgba(255, 255, 255, 0.14)"
                className={`group card-shine relative flex w-full min-h-[270px] overflow-hidden text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:shadow-[0_22px_40px_rgba(4,27,40,0.32)] md:min-h-[300px] ${
                  index === 1
                    ? 'bg-[linear-gradient(135deg,rgba(16,47,62,.95),rgba(4,27,40,.96))]'
                    : 'bg-[linear-gradient(135deg,rgba(7,117,125,.88),rgba(7,79,91,.92))]'
                }`}
              >
                <div
                  className={`absolute -bottom-[95px] h-[280px] w-[280px] rounded-full border border-white/10 opacity-85 transition-transform duration-700 group-hover:scale-110 group-hover:border-white/25 ${
                    index === 1 ? 'animate-float-reverse left-[-65px]' : 'animate-float-slow right-[-70px]'
                  }`}
                  aria-hidden="true"
                />
                <div className="relative z-20 mx-auto flex h-full max-w-[390px] flex-col items-center px-[25px] py-[20px] text-center sm:px-[35px] sm:py-[23px]">
                  <div className="mb-[14px] grid h-[58px] w-[58px] place-items-center rounded-full bg-white text-[29px] text-[#087d83] shadow-[0_5px_12px_rgba(0,0,0,.12)] ring-0 ring-white/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:ring-4 sm:h-[62px] sm:w-[62px]">
                    <FeatureIcon type={card.icon} />
                  </div>
                  <AnimatedWords
                    as="h2"
                    text={card.title}
                    immediate={isPageReady}
                    delayMs={150 + index * 110}
                    staggerMs={60}
                    className="font-[Montserrat] text-[18px] font-black leading-[1.2] sm:text-[20px]"
                  />
                  <span
                    aria-hidden="true"
                    className="my-2.5 h-px w-8 rounded-full bg-white/40 transition-all duration-500 group-hover:w-16 group-hover:bg-white/80"
                  />
                  <p className="mb-[12px] max-w-[360px] text-[11px] font-medium leading-[1.55] text-white/90 transition-colors duration-300 group-hover:text-white sm:text-[11.5px]">
                    {card.text}
                  </p>
                  <a
                    className="mt-auto inline-grid h-[31px] min-w-[92px] place-items-center rounded-[18px] border border-white/70 px-4 text-[10px] font-semibold no-underline transition-all duration-300 hover:bg-white hover:text-[#087c83] hover:shadow-[0_6px_14px_rgba(0,0,0,0.16)]"
                    href="#contact"
                    onClick={(event) => {
                      event.preventDefault()
                      navigateToSection('#contact')
                    }}
                  >
                    Read More
                  </a>
                </div>
              </InteractiveCard>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}

export default HomePage
