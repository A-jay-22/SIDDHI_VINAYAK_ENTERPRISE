import { FaFlask, FaFileAlt, FaTint, FaIndustry, FaCubes } from 'react-icons/fa'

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
    <main id="divisions" className="min-h-screen scroll-mt-[132px]  bg-[#f7f8f8] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="mx-auto max-w-[1200px] " aria-label="Business divisions">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-9 lg:gap-y-12 ">
          {divisions.map((division, index) => (
            <article
              key={`${division.title}-${index}`}
              className="group flex min-w-0 flex-col items-center "
            >
              <div className="relative w-full overflow-visible">
                <img
                  src={division.image}
                  alt={division.title}
                  className="aspect-[1/1] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] rounded-lg"
                  loading="lazy"
                />
                <div className="absolute left-1/2 top-full z-10 grid h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[#f7f8f8] bg-[#14717a] text-white shadow-[0_4px_10px_rgba(0,0,0,.16)]">
                  <div className="h-6 w-6 text-[22px]">
                    <DivisionIcon type={division.icon} />
                  </div>
                </div>
              </div>

              <h2 className="mt-10 max-w-full px-2 text-center font-[Montserrat,Arial,sans-serif] text-[14px] font-extrabold leading-[1.25] text-[#171717] sm:text-[15px]">
                {division.title}
              </h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Card