import { FaFlask, FaFileAlt, FaTint, FaIndustry, FaCubes } from 'react-icons/fa'
import InteractiveCard from './InteractiveCard'

const divisions = [
  {
    title: 'DYESTUFF DIVISION',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9Twzdi2-R-lQQkQvo_dtujj4KpwkDVjMUI0lb9DyY3A&s=10',
    icon: 'flask',
  },
  {
    title: 'SULPHUR & BULK CHEMICAL DIVISION',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbSdwqHdTwg4oDf8sWKkpHgVYc9q1s7gOE79Av75Czbw&s=10',
    icon: 'document',
  },
  {
    title: 'WATER PURIFICATION DIVISION',
    image: 'https://storage.googleapis.com/nanoschool-in-website-wp-media-to-gcp-offload/2026/07/ebc4440f-biopolymer-768x768.jpg',
    icon: 'water',
  },
  {
    title: 'CHLOR ALKALI DIVISION',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgjqnA_gV5MeZ5PIcpKKvFbDA50sTW1Pe3fDcolrYwfg&s=10',
    icon: 'industry',
  },
  {
    title: 'PHARMA DIVISION',
    image: 'https://www.pharmaadda.in/wp-content/uploads/2024/06/Top-10-aceclofenac-syrup-Brands-in-India.jpg',
    icon: 'molecules',
  },
  {
    title: 'DYE INTERMEDIATE DIVISION',
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=600&q=85',
    icon: 'flask',
  },
  {
    title: 'DYESTUFF DIVISION',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=85',
    icon: 'flask',
  },
  {
    title: 'WATER PURIFICATION DIVISION',
    image: 'https://storage.googleapis.com/nanoschool-in-website-wp-media-to-gcp-offload/2026/07/ebc4440f-biopolymer-768x768.jpg',
    icon: 'water',
  },
]

const DivisionIcon = ({ type }) => {
  if (type === 'document') {
    return <FaFileAlt aria-hidden="true" />
  }

  if (type === 'water') {
    return <FaTint aria-hidden="true" />
  }

  if (type === 'industry') {
    return <FaIndustry aria-hidden="true" />
  }

  if (type === 'molecules') {
    return <FaCubes aria-hidden="true" />
  }

  return <FaFlask aria-hidden="true" />
}

const Card = () => {
  return (
    <main id="divisions" className="min-h-screen scroll-mt-[132px] bg-[#f7f8f8] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="mx-auto max-w-[1200px]" aria-label="Business divisions">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-9 lg:gap-y-12">
          {divisions.map((division, index) => (
            <div
              key={`${division.title}-${index}`}
              data-reveal="zoom"
              style={{ transitionDelay: `${(index % 4) * 85}ms` }}
            >
              <InteractiveCard
                maxTilt={2.6}
                spotlightColor="rgba(20, 113, 122, 0.08)"
                className="group flex min-w-0 flex-col items-center rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="relative w-full overflow-visible">
                  <div className="card-shine relative overflow-hidden rounded-lg shadow-[0_8px_20px_rgba(16,23,34,0.08)] transition-shadow duration-500 group-hover:shadow-[0_18px_36px_rgba(20,113,122,0.2)]">
                    <img
                      src={division.image}
                      alt={division.title}
                      className="aspect-[1/1] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b4b52]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>
                  <div className="absolute left-1/2 top-full z-20 -translate-x-1/2 -translate-y-1/2">
                    <div className="grid h-[58px] w-[58px] place-items-center rounded-full border-[5px] border-[#f7f8f8] bg-[#14717a] text-white shadow-[0_4px_12px_rgba(0,0,0,.16)] ring-0 ring-[#14717a]/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-[#0d5860] group-hover:ring-4">
                      <div className="grid h-6 w-6 place-items-center text-[22px]">
                        <DivisionIcon type={division.icon} />
                      </div>
                    </div>
                  </div>
                </div>

                <h2 className="mt-10 max-w-full px-2 text-center font-[Montserrat,Arial,sans-serif] text-[14px] font-extrabold leading-[1.25] text-[#171717] transition-colors duration-300 group-hover:text-[#14717a] sm:text-[15px]">
                  {division.title}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-2 h-[2px] w-10 origin-center scale-x-0 rounded-full bg-[#14717a] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </InteractiveCard>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Card
