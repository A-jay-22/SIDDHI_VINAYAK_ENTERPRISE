import { FaUserTie, FaMapMarkedAlt, FaUsers } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import { AnimatedEyebrow, AnimatedWords, CountUp } from './AnimatedText'
import InteractiveCard from './InteractiveCard'
import { navigateToSection } from '../utils/navigation'

const stats = [
  {
    icon: FaUserTie,
    target: 5,
    suffix: '+',
    formatComma: false,
    label: 'YEARS OF EXPERTISE',
  },
  {
    icon: FaMapMarkedAlt,
    target: 10,
    suffix: '+',
    formatComma: false,
    label: 'GLOBAL BRANCHES',
  },
  {
    icon: FaUsers,
    target: 5000,
    suffix: '+',
    formatComma: true,
    label: 'CUSTOMERS',
  },
]

const About = () => {
  return (
    <section id="about" className="scroll-mt-[132px] bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid items-center gap-10 lg:grid-cols-[350px_minmax(0,1fr)] lg:gap-12">
          <div className="relative">
            <div
              data-reveal="left"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-lg border-2 border-[#16847d]/25 sm:block"
            />
            <div
              data-reveal="clip"
              className="group card-shine relative overflow-hidden rounded-lg shadow-[0_14px_34px_rgba(16,23,34,0.1)]"
            >
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85"
                alt="Business professionals discussing solutions"
                className="aspect-[4/4.1] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
          </div>

          <div>
            <AnimatedEyebrow
              text="WELCOME TO"
              className="text-[13px] font-extrabold tracking-[0.02em] text-[#171717] sm:text-[15px]"
            />
            <AnimatedWords
              as="h1"
              text="SHIDDHIYINAYAK ENTERPRISE"
              shimmer
              staggerMs={65}
              className="mt-3 text-[29px] font-extrabold leading-tight sm:text-[34px] lg:text-[38px]"
            />

            <div className="mt-5 space-y-4 text-[12px] font-medium leading-[1.55] text-[#333] sm:text-[13px]">
              <p data-reveal="up" style={{ transitionDelay: '100ms' }}>
                Shiddhivinayak Enterprise serves as a trusted distributor and solutions provider,
                combining advanced technological offerings from industry leaders with decades of
                expertise in process and application technologies. We align with emerging market
                trends, delivering innovative solutions to businesses for over 10 years.
              </p>
              <p data-reveal="up" style={{ transitionDelay: '180ms' }}>
                We offer specialized solutions for industries such as automotive engineering,
                construction, plastics, electrical, aerospace, marine, container and cabinet
                manufacturing, wind energy, packaging, and hygiene and material protection for
                textiles and plastics.
              </p>
              <p data-reveal="up" style={{ transitionDelay: '260ms' }}>
                Our portfolio includes a wide range of products such as adhesives, sealants,
                composite materials, resins, electronic casting and encapsulation, lubricant
                additives, packaging and labeling adhesives, as well as additives for hygiene and
                material protection.
              </p>
            </div>

            <div data-reveal="up" style={{ transitionDelay: '340ms' }}>
              <a
                href="#company"
                onClick={(event) => {
                  event.preventDefault()
                  navigateToSection('#company')
                }}
                className="group card-shine mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#111] px-7 text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#16847d] hover:shadow-[0_10px_22px_rgba(22,132,125,0.28)]"
              >
                <span>Read More</span>
                <HiArrowRight className="hidden text-[14px] transition-transform duration-300 group-hover:translate-x-1.5 sm:block" />
              </a>
            </div>
          </div>
        </div>

        <div
          data-reveal="up"
          className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg bg-[#3e7f82] shadow-[0_16px_36px_rgba(22,132,125,0.16)] sm:grid-cols-3 lg:mt-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                data-reveal="zoom"
                style={{ transitionDelay: `${index * 110}ms` }}
                className="border-b border-white/20 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <InteractiveCard
                  as="div"
                  maxTilt={1.5}
                  spotlightColor="rgba(255, 255, 255, 0.14)"
                  className="group flex min-h-[155px] flex-col items-center justify-center px-4 py-7 text-white transition-colors duration-300 hover:bg-white/[0.05] sm:min-h-[180px] sm:py-8"
                >
                  <div className="relative z-20 grid h-[58px] w-[58px] place-items-center rounded-full bg-[#91bec0] text-[#26383a] ring-0 ring-white/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-white group-hover:text-[#16847d] group-hover:ring-4">
                    <Icon className="text-[25px]" aria-hidden="true" />
                  </div>
                  <strong className="relative z-20 mt-3 text-[32px] leading-none sm:text-[34px]">
                    <CountUp
                      target={stat.target}
                      suffix={stat.suffix}
                      formatComma={stat.formatComma}
                    />
                  </strong>
                  <span className="relative z-20 mt-3 text-[12px] font-bold tracking-[0.02em] sm:text-[13px]">
                    {stat.label}
                  </span>
                </InteractiveCard>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
