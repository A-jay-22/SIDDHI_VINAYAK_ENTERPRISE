import { FaUserTie, FaMapMarkedAlt, FaUsers } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'

const stats = [
  {
    icon: FaUserTie,
    value: '5+',
    label: 'YEARS OF EXPERTISE',
  },
  {
    icon: FaMapMarkedAlt,
    value: '10+',
    label: 'GLOBAL BRANCHES',
  },
  {
    icon: FaUsers,
    value: '5,000+',
    label: 'CUSTOMERS',
  },
]

const About = () => {
  return (
    <section id="about" className="scroll-mt-[132px] bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid items-center gap-10 lg:grid-cols-[350px_minmax(0,1fr)] lg:gap-12">
          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85"
              alt="Business professionals discussing solutions"
              className="aspect-[4/4.1] w-full object-cover object-center"
            />
          </div>

          <div>
            <p className="mb-3 text-[13px] font-extrabold tracking-[0.02em] text-[#171717] sm:text-[15px]">
              WELCOME TO
            </p>
            <h1 className="text-[29px] font-extrabold leading-tight text-[#16847d] sm:text-[34px] lg:text-[38px]">
              SHIDDHIYINAYAK ENTERPRISE
            </h1>

            <div className="mt-5 space-y-4 text-[12px] font-medium leading-[1.55] text-[#333] sm:text-[13px]">
              <p>
                Shiddhivinayak Enterprise serves as a trusted distributor and solutions provider,
                combining advanced technological offerings from industry leaders with decades of
                expertise in process and application technologies. We align with emerging market
                trends, delivering innovative solutions to businesses for over 10 years.
              </p>
              <p>
                We offer specialized solutions for industries such as automotive engineering,
                construction, plastics, electrical, aerospace, marine, container and cabinet
                manufacturing, wind energy, packaging, and hygiene and material protection for
                textiles and plastics.
              </p>
              <p>
                Our portfolio includes a wide range of products such as adhesives, sealants,
                composite materials, resins, electronic casting and encapsulation, lubricant
                additives, packaging and labeling adhesives, as well as additives for hygiene and
                material protection.
              </p>
            </div>

            <a
              href="#company"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#111] px-7 text-[11px] font-bold text-white transition hover:bg-[#16847d]"
            >
              Read More
              <HiArrowRight className="hidden text-[14px] sm:block" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg bg-[#3e7f82] py-7 sm:grid-cols-3 sm:py-8 lg:mt-12">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex min-h-[125px] flex-col items-center justify-center border-b border-white/20 px-4 text-white last:border-b-0 sm:min-h-[150px] sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <div className="grid h-[58px] w-[58px] place-items-center rounded-full bg-[#91bec0] text-[#26383a]">
                  <Icon className="text-[25px]" aria-hidden="true" />
                </div>
                <strong className="mt-3 text-[32px] leading-none sm:text-[34px]">
                  {stat.value}
                </strong>
                <span className="mt-3 text-[12px] font-bold tracking-[0.02em] sm:text-[13px]">
                  {stat.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
