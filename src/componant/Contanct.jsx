import { FaBroom, FaTools, FaCogs, FaTh } from 'react-icons/fa'
import { AnimatedEyebrow, AnimatedWords } from './AnimatedText'
import InteractiveCard from './InteractiveCard'

const maintenanceItems = [
  { title: 'CLEANING', icon: FaBroom },
  { title: 'DISMANTLING', icon: FaTools },
  { title: 'RECONDITIONING', icon: FaCogs },
  { title: 'ASSEMBLY', icon: FaTh },
]

const teamMembers = [
  {
    name: 'GUNDERAO MANURKAR',
    description: 'My name is Gunderao Manurkar and I am your contact for electro plating compounds | adhesives | composites & tooling materials.',
  },
  {
    name: 'GUNDERAO MANURKAR',
    description: 'My name is Gunderao Manurkar and I am your contact for electro plating compounds | adhesives | composites & tooling materials.',
  },
  {
    name: 'GUNDERAO MANURKAR',
    description: 'My name is Gunderao Manurkar and I am your contact for electro plating compounds | adhesives | composites & tooling materials.',
  },
  {
    name: 'GUNDERAO MANURKAR',
    description: 'My name is Gunderao Manurkar and I am your contact for electro plating compounds | adhesives | composites & tooling materials.',
  },
]

const Contanct = () => {
  return (
    <>
      <section
        id="maintenance"
        className="relative scroll-mt-[132px] overflow-hidden bg-[#397f87] px-5 py-10 text-white sm:px-8 lg:px-12 lg:py-12"
        aria-labelledby="maintenance-heading"
      >
        <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
          <div className="animate-float-slow absolute left-[8%] top-[18%] h-28 w-28 rounded-full border-[18px] border-white" />
          <div className="animate-float-reverse absolute right-[10%] top-[30%] h-36 w-36 rounded-full border-[18px] border-white" />
          <div className="animate-float-slow absolute bottom-[-50px] left-[35%] h-48 w-48 rounded-full border-[22px] border-white" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <AnimatedWords
            as="h2"
            text="Maintenance Products"
            shimmer="light"
            className="text-center text-[28px] font-black uppercase sm:text-[38px]"
          />

          <div
            data-reveal="timeline"
            id="maintenance-heading"
            className="mt-9 grid grid-cols-2 gap-y-9 md:grid-cols-4"
          >
            {maintenanceItems.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="group relative flex flex-col items-center"
                >
                  {index < maintenanceItems.length - 1 && (
                    <div
                      className="timeline-connector absolute left-1/2 top-[42px] hidden h-px w-full bg-white/65 md:block"
                      style={{ transitionDelay: `${index * 170 + 170}ms` }}
                      aria-hidden="true"
                    />
                  )}
                  {index > 0 && (
                    <div
                      className="timeline-connector absolute right-1/2 top-[42px] hidden h-px w-full bg-white/65 md:block"
                      style={{ transitionDelay: `${(index - 1) * 170 + 170}ms` }}
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className="timeline-node relative z-10"
                    style={{ transitionDelay: `${index * 140}ms` }}
                  >
                    <div className="relative grid h-[84px] w-[84px] place-items-center rounded-full bg-white text-[#1b766e] shadow-[0_8px_20px_rgba(0,0,0,0.14)] ring-0 ring-white/30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:ring-4 group-hover:shadow-[0_14px_28px_rgba(0,0,0,0.22)]">
                      <Icon className="text-[34px]" aria-hidden="true" />
                    </div>
                  </div>
                  <h3
                    className="timeline-node mt-4 text-[13px] font-black tracking-[0.04em] text-white transition-all duration-300 group-hover:tracking-[0.08em] sm:text-[15px]"
                    style={{ transitionDelay: `${index * 140 + 70}ms` }}
                  >
                    {item.title}
                  </h3>
                </div>
              )
            })}
          </div>

          <p
            data-reveal="up"
            style={{ transitionDelay: '200ms' }}
            className="mx-auto mt-8 max-w-[1030px] text-center text-[10.5px] font-semibold leading-[1.55] sm:text-[12px]"
          >
            In the maintenance process of capital goods, time is one of the most important factors.
            It is therefore all the more important to select the right chemical agent. For example,
            selecting an efficient cleaner from Bonema can save up to 20% time when steam cleaning
            down distillation columns before disassembly components. In assembly, you must be able
            to rely on proven products that are designed for a wide range of applications.
          </p>
        </div>
      </section>

      <section
        id="team"
        className="scroll-mt-[132px] bg-white px-5 py-10 text-center sm:px-8 lg:px-12 lg:py-12"
        aria-labelledby="team-heading"
      >
        <div className="flex flex-col items-center">
          <AnimatedEyebrow
            text="OUR TEAM"
            align="center"
            className="text-[13px] font-black text-[#111] sm:text-[15px]"
          />
          <AnimatedWords
            as="h2"
            text="CONTACT OUR EXPERTS!"
            shimmer
            className="mt-1 text-[30px] font-black sm:text-[38px]"
          />
        </div>

        <div id="team-heading" className="sr-only">CONTACT OUR EXPERTS!</div>

        <div className="mx-auto mt-8 grid max-w-[1120px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div
              key={`${member.name}-${index}`}
              data-reveal="zoom"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <InteractiveCard
                maxTilt={2.6}
                spotlightColor="rgba(22, 132, 125, 0.08)"
                className="group card-shine relative overflow-hidden rounded-[7px] border border-[#dfe4e4] bg-white text-center shadow-[0_4px_12px_rgba(0,0,0,.04)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#16847d]/45 hover:shadow-[0_20px_38px_rgba(22,132,125,0.14)]"
              >
                <div className="relative h-[230px] overflow-hidden bg-[#edf2f3] sm:h-[220px] lg:h-[230px]">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85"
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16847d]/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
                <div className="relative z-20 px-5 pb-6 pt-4">
                  <h3 className="text-[14px] font-black text-[#16847d] transition-colors duration-300 group-hover:text-[#0f5e59] sm:text-[15px]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-[10.5px] font-medium leading-[1.45] text-[#333] sm:text-[11px]">
                    {member.description}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#16847d] to-[#34c7bd] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </InteractiveCard>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Contanct
