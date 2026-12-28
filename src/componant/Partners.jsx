const partners = [
  { name: 'BASF', logo: 'https://th.bing.com/th/id/OIP.B401Y7DnqrxNJbNn2Gb8iQHaDt?w=323&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
  { name: 'Dow', logo: 'https://logodix.com/logo/1334061.png' },
  { name: 'DuPont', logo: 'https://logos-world.net/wp-content/uploads/2022/07/DuPont-Logo.jpg' },
  { name: 'Merck', logo: 'https://th.bing.com/th/id/OIP.w3QblNj36I2NfoKo4MfDKwAAAA?w=256&h=78&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
  { name: 'Henkel', logo: 'https://logowik.com/content/uploads/images/228_henkel_logo.jpg' },
  { name: 'Huntsman', logo: 'https://www.liblogo.com/img-logo/hu6001hb32-huntsman-logo-huntsman-logo-industry--com.png' },
  { name: 'Porcher Industries', logo: 'https://th.bing.com/th/id/OIP.tCyzzOYvnyprDKcWyxGY1gHaHQ?w=184&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
  { name: 'Songwon', logo: 'https://th.bing.com/th/id/OIP.wxEn4CGls2dpv-BtCrCr4wHaET?w=289&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
]

const Partners = () => {
  return (
    <main
      id="partners"
      className="scroll-mt-[132px] bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-14"
    >
      <section className="mx-auto max-w-[1120px]">
        <div className="grid items-center gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">
          <div>
            <p className="text-[12px] font-bold uppercase text-[#111] sm:text-[13px]">
              PARTNERS
            </p>
            <h1 className="mt-3 max-w-[300px] text-[30px] font-black leading-[1.15] text-[#16847d] sm:text-[36px]">
              OUR PARTNERS IN INDIA
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6 ">
            {partners.map((partner) => (
              <article
                key={partner.name}
                className="grid aspect-square w-full place-items-center rounded-full border border-[#d0d6d8] bg-white px-5 shadow-[0_2px_8px_rgba(0,0,0,.025)]"
                aria-label={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-[58px] max-w-[120px] object-contain"
                  loading="lazy"
                />
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Partners
