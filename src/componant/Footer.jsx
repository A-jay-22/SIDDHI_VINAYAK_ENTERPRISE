import { FaMapMarkerAlt, FaPhoneAlt, FaFax, FaEnvelope, FaFacebookF, FaLinkedinIn, FaGlobe } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { navigateToSection } from '../utils/navigation'

const usefulLinks = [
  ['Home', '#home'],
  ['Company', '#about'],
  ['Division', '#divisions'],
  ['Vendor Registration', '#partners'],
  ['She Policy', '#services'],
  ['Gallery', '#partners'],
  ['Career', '#about'],
  ['Contact', '#partners'],
]

const industryLinks = [
  ['Company Overview', '#about'],
  ['Production', '#divisions'],
  ['SHE Policy', '#services'],
  ['Certificate & Awards', '#partners'],
  ['Downloads', '#specifications'],
  ['Life@Siddhi Vinayak', '#about'],
]

const solutionLinks = [
  ['Company Overview', '#about'],
  ['Production', '#divisions'],
  ['SHE Policy', '#services'],
  ['Certificate & Awards', '#partners'],
  ['Downloads', '#specifications'],
  ['Life@Siddhi Vinayak', '#about'],
]

const serviceLinks = [
  ['laboratories', '#services'],
  ['Technical Training', '#services'],
  ['Decanting & Customizing', '#services'],
  ['Mixing/Blending & Formulating', '#services'],
  ['Adhesive Competence Center', '#services'],
]

const FooterColumn = ({ title, links, delay = 0 }) => {
  return (
    <div data-reveal="up" style={{ transitionDelay: `${delay}ms` }}>
      <h2 className="text-[13px] font-black uppercase text-white sm:text-[14px]">{title}</h2>
      <nav className="mt-5 space-y-[10px]" aria-label={title}>
        {links.map(([label, to]) => (
          <a
            key={label}
            href={to}
            onClick={(event) => {
              event.preventDefault()
              navigateToSection(to)
            }}
            className="block text-[12px] font-medium leading-tight text-white/85 transition-all duration-300 hover:translate-x-1.5 hover:text-[#73c2c3]"
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}

const ContactItem = ({ icon: Icon, title, children }) => {
  return (
    <div className="group flex items-start gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#111827] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#16847d] group-hover:text-white">
        <Icon className="text-[14px]" aria-hidden="true" />
      </div>
      <div className="pt-1">
        <h3 className="text-[11px] font-black uppercase text-white sm:text-[12px]">{title}</h3>
        <div className="mt-1 text-[9.5px] leading-[1.55] text-white/80 sm:text-[10px]">{children}</div>
      </div>
    </div>
  )
}

const Footer = () => {
  return (
    <footer className="bg-[#1a1e2b] text-white">
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7">
          <FooterColumn title="Useful Links" links={usefulLinks} delay={0} />
          <FooterColumn title="Industry" links={industryLinks} delay={80} />
          <FooterColumn title="Our Solutions" links={solutionLinks} delay={160} />
          <FooterColumn title="Our Services" links={serviceLinks} delay={240} />

          <div data-reveal="up" style={{ transitionDelay: '320ms' }}>
            <h2 className="text-[13px] font-black uppercase text-white sm:text-[14px]">Contact Us</h2>
            <div className="mt-5 space-y-5">
              <ContactItem icon={FaMapMarkerAlt} title="Head Office">
                30-32, Sanyam Complex, Near Puningar Railway Crossing,
                <br className="hidden xl:block" /> Jesshodnagar Vatva Ahmedabad-382445
              </ContactItem>
              <ContactItem icon={FaPhoneAlt} title="Contact No">
                +91 98245 48916
              </ContactItem>
              <ContactItem icon={FaFax} title="Fax">
                +91 76009 99933
              </ContactItem>
              <ContactItem icon={FaEnvelope} title="Email">
                info@siddhivinayakind80.com
              </ContactItem>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-5 text-[11px] text-white/90 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="leading-relaxed">
            2025©Shiddhivinayak Enterprise. | Imprint | Privacy Policy | Disclaimer | Terms and Conditions | Sitemap
          </p>
          <div className="flex items-center gap-5 text-[14px]">
            <a href="#" aria-label="Facebook" className="transition-all duration-300 hover:-translate-y-1 hover:text-[#73c2c3]"><FaFacebookF /></a>
            <a href="#" aria-label="LinkedIn" className="transition-all duration-300 hover:-translate-y-1 hover:text-[#73c2c3]"><FaLinkedinIn /></a>
            <a href="#" aria-label="X" className="transition-all duration-300 hover:-translate-y-1 hover:text-[#73c2c3]"><FaXTwitter /></a>
            <a href="#" aria-label="Social network" className="transition-all duration-300 hover:-translate-y-1 hover:text-[#73c2c3]"><FaGlobe /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
