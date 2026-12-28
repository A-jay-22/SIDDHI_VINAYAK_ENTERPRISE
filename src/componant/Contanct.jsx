import { FaBroom, FaTools, FaCogs, FaTh } from 'react-icons/fa'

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
        className="relative overflow-hidden bg-[#397f87] px-5 py-10 text-white sm:px-8 lg:px-12 lg:py-12"
        aria-labelledby="maintenance-heading"
      >
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute left-[8%] top-[18%] h-28 w-28 rounded-full border-[18px] border-white" />
        <div className="absolute right-[10%] top-[30%] h-36 w-36 rounded-full border-[18px] border-white" />
        <div className="absolute bottom-[-50px] left-[35%] h-48 w-48 rounded-full border-[22px] border-white" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        <h2
          id="maintenance-heading"
          className="text-center text-[28px] font-black uppercase sm:text-[38px]"
        >
          Maintenance Products
        </h2>

        <div className="mt-9 grid grid-cols-2 gap-y-9 md:grid-cols-4">
          {maintenanceItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="relative flex flex-col items-center">
                {index < maintenanceItems.length - 1 && (
                  <div
                    className="absolute left-1/2 top-[42px] hidden h-px w-full bg-white/65 md:block"
                    aria-hidden="true"
                  />
                )}
                {index > 0 && (
                  <div
                    className="absolute right-1/2 top-[42px] hidden h-px w-full bg-white/65 md:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 grid h-[84px] w-[84px] place-items-center rounded-full bg-white text-[#1b766e]">
                  <Icon className="text-[34px]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[13px] font-black text-white sm:text-[15px]">
                  {item.title}
                </h3>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-8 max-w-[1030px] text-center text-[10.5px] font-semibold leading-[1.55] sm:text-[12px]">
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
        <p className="text-[13px] font-black text-[#111] sm:text-[15px]">OUR TEAM</p>
        <h2
          id="team-heading"
          className="mt-1 text-[30px] font-black text-[#16847d] sm:text-[38px]"
        >
          CONTACT OUR EXPERTS!
        </h2>

        <div className="mx-auto mt-8 grid max-w-[1120px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <article
              key={`${member.name}-${index}`}
              className="overflow-hidden rounded-[7px] border border-[#dfe4e4] bg-white text-center shadow-[0_4px_10px_rgba(0,0,0,.04)]"
            >
              <div className="h-[230px] overflow-hidden bg-[#edf2f3] sm:h-[220px] lg:h-[230px]">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85"
                  alt={member.name}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="px-5 pb-6 pt-4">
                <h3 className="text-[14px] font-black text-[#16847d] sm:text-[15px]">
                  {member.name}
                </h3>
                <p className="mt-2 text-[10.5px] font-medium leading-[1.45] text-[#333] sm:text-[11px]">
                  {member.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default Contanct
