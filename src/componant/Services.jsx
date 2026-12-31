import { FaMicroscope, FaChalkboardTeacher, FaTools } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import adhesiveChart from '../assets/adhesive-chart.png'
import { AnimatedEyebrow, AnimatedWords } from './AnimatedText'
import InteractiveCard from './InteractiveCard'

const services = [
  {
    title: 'LABORATORIES',
    description: 'In our laboratories, we combine application-technical tests and analytical investigations with first-class technical expertise. For the testing of adhesives, textil...',
    image: 'https://media.istockphoto.com/id/1365131178/photo/young-asian-indian-good-looking-female-lab-technician.jpg?s=612x612&w=0&k=20&c=h1tfq7qHUCbhAtC2U09Q5oNLXVMIQXybSVpyzPUoq50=',
    icon: FaMicroscope,
  },
  {
    title: 'TECHNICAL TRAINING',
    description: 'As an interface between the chemical industry and the processing industry, we feel responsible for sharing our product and practical knowledge with users.....',
    image: 'https://cdn.phenompeople.com/CareerConnectResources/PACPACGLOBAL/images/KLskillspecific2-1753094298156.png',
    icon: FaChalkboardTeacher,
  },
  {
    title: 'DECANTING & CUSTOMIZING',
    description: 'More convenience, flexibility and cost-effectiveness when dosing specialty chemicals. We make this possible with our customized refill service. On...',
    image: 'https://c.ndtvimg.com/2024-11/gog48gd_coffee_625x300_25_November_24.jpg?im=FeatureCrop,algorithm=dnn,width=640,height=360,output=(format=webp,quality=90)',
    icon: FaTools,
  },
]

const Services = () => {
  return (
    <main
      id="services"
      className="scroll-mt-[132px] bg-[#f4f7f8] px-5 py-5 sm:px-8 lg:px-12 lg:py-8"
    >
      <section className="mx-auto grid max-w-[1120px] gap-4 lg:grid-cols-[250px_1fr] lg:items-end">
        <div>
          <AnimatedEyebrow
            text="WHAT WE OFFER"
            className="text-[13px] font-extrabold text-[#151515]"
          />
          <AnimatedWords
            as="h1"
            text="OUR SERVICES"
            shimmer
            className="mt-1 text-[30px] font-black leading-tight sm:text-[38px]"
          />
        </div>

        <p
          data-reveal="right"
          style={{ transitionDelay: '120ms' }}
          className="text-[12px] font-medium leading-[1.55] text-[#333] sm:text-[13px]"
        >
          We offer you innovative solutions and the appropriate services around your application.
          With technical advice and training, we support you through know-how transfer in
          production and development. On request, we conduct customer-specific application tests
          in our laboratories and our Adhesive Competence Center. Our refill and formulation
          service enables needs-based quantities and creates more flexibility for your processes.
        </p>
      </section>

      <section className="relative mx-auto mt-8 max-w-[1120px]" aria-label="Service cards">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                data-reveal="up"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <InteractiveCard
                  maxTilt={2.4}
                  spotlightColor="rgba(22, 132, 125, 0.09)"
                  className="group card-shine h-full overflow-hidden rounded-lg border border-[#dfe4e4] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#16847d]/45 hover:shadow-[0_22px_40px_rgba(22,132,125,0.13)]"
                >
                  <div className="relative h-[210px] overflow-hidden sm:h-[220px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d4d4a]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="absolute bottom-0 left-3 z-20 grid h-[52px] w-[52px] place-items-center rounded-t-md bg-[#16847d] text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-[58px] group-hover:bg-[#0f645e]">
                      <Icon className="text-[22px] transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="relative z-20 px-4 pb-5 pt-5 sm:px-5">
                    <h2 className="text-[17px] font-black text-[#171717] transition-colors duration-300 group-hover:text-[#16847d]">
                      {service.title}
                    </h2>
                    <p className="mt-3 min-h-[78px] text-[12px] font-medium leading-[1.55] text-[#333]">
                      {service.description}
                    </p>
                    <span
                      className="mt-2 inline-flex items-center gap-2 text-[#16847d]"
                      aria-label={`Learn more about ${service.title}`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-0 rounded-full bg-[#16847d] transition-all duration-300 group-hover:w-5"
                      />
                      <HiArrowRight className="text-2xl transition-transform duration-300 group-hover:translate-x-1" />
                      <span className="-translate-x-2 text-[11px] font-bold tracking-[0.06em] uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        Explore
                      </span>
                    </span>
                  </div>
                </InteractiveCard>
              </div>
            )
          })}
        </div>
      </section>

      <section
        className="mt-10 grid grid-cols-1 items-center gap-8 bg-white px-0 py-6 sm:px-2 lg:grid-cols-[360px_1fr] lg:gap-12"
        aria-label="Industrial adhesive applications"
      >
        <div data-reveal="left">
          <InteractiveCard
            as="div"
            maxTilt={2}
            spotlightColor="rgba(22, 132, 125, 0.08)"
            className="group card-shine overflow-hidden rounded-lg border border-[#e9efef] bg-white shadow-[0_12px_30px_rgba(16,23,34,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(22,132,125,0.14)]"
          >
            <img
              src={adhesiveChart}
              alt="Industrial adhesive application chart"
              className="h-auto w-full rounded-lg object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              loading="lazy"
            />
          </InteractiveCard>
        </div>
        <div>
          <AnimatedWords
            as="h2"
            lines={['ADHESIVES FOR YOUR', 'INDUSTRIAL APPLICATION']}
            staggerMs={65}
            className="text-[30px] font-black leading-[1.12] text-[#0a0a0a] sm:text-[38px] lg:text-[42px]"
          />

          <div className="mt-5 space-y-4 text-[12px] font-semibold leading-[1.55] text-[#111] sm:text-[14px] lg:text-[15px]">
            <p
              data-reveal="right"
              style={{ transitionDelay: '100ms' }}
              className="border-l-2 border-transparent pl-0 transition-all duration-300 hover:border-[#16847d] hover:pl-3"
            >
              Known for their strong bond and durability, epoxy adhesives are widely used in
              automotive assembly for bonding metal, plastic, and glass parts. They provide high
              shear strength and resistance to vibrations, making them ideal for structural parts.
            </p>
            <p
              data-reveal="right"
              style={{ transitionDelay: '180ms' }}
              className="border-l-2 border-transparent pl-0 transition-all duration-300 hover:border-[#16847d] hover:pl-3"
            >
              Polyurethane Adhesives: Flexible and impact-resistant, polyurethane adhesives are used
              in automotive body parts, windshield bonding, and interior trim.
            </p>
            <p
              data-reveal="right"
              style={{ transitionDelay: '260ms' }}
              className="border-l-2 border-transparent pl-0 transition-all duration-300 hover:border-[#16847d] hover:pl-3"
            >
              Acrylic Adhesives: These are used for quick assembly and bonding of automotive parts,
              providing strong and durable bonds.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services
