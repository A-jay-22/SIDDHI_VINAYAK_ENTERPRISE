import { useState } from 'react'
import { FaPhoneAlt, FaChevronDown } from 'react-icons/fa'

const inputClass =
  'h-[46px] w-full rounded-[5px] border border-[#dfe4e8] bg-white px-4 text-[12px] text-[#222] outline-none transition placeholder:text-[#222] focus:border-[#16847d] focus:ring-2 focus:ring-[#16847d]/10'

const Form = () => {
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="scroll-mt-[132px] bg-[#f4f7f8] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto grid max-w-[1120px] items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">
        <div className="pt-2 lg:pt-36">
          <p className="text-[19px] font-black text-[#111]">GET IN TOUCH</p>
          <h2 className="mt-1 text-[34px] font-black leading-[1.05] text-[#16847d] sm:text-[40px]">
            SEND US MESSAGE
          </h2>
          <p className="mt-7 max-w-[350px] text-[12px] font-medium leading-[1.55] text-[#333]">
            Please complete all fields marked with <strong>*</strong> so that we can get back to you as soon as possible.
          </p>

          <a
            href="tel:+919824548916"
            className="mt-8 flex items-center gap-4 text-[#16847d]"
            aria-label="Call +91 98245 48916"
          >
            <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full bg-[#16847d] text-white">
              <FaPhoneAlt className="text-[22px]" />
            </span>
            <span>
              <span className="block text-[12px] font-black text-[#222]">If you Have Any Questions Call Us On</span>
              <span className="mt-1 block text-[27px] font-black  sm:text-[25px]">
                +91 98245 48916
              </span>
            </span>
          </a>
        </div>

        <form
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
        >
          <label className="relative">
            <span className="sr-only">Region or land</span>
            <select className={`${inputClass} appearance-none pr-10`} defaultValue="">
              <option value="" disabled>Select Region/Land *</option>
              <option value="gujarat">Gujarat</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="india">India</option>
              <option value="international">International</option>
            </select>
            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px]" />
          </label>

          <label className="relative">
            <span className="sr-only">Industry</span>
            <select className={`${inputClass} appearance-none pr-10`} defaultValue="">
              <option value="" disabled>Please Select your Industry *</option>
              <option value="automotive">Automotive</option>
              <option value="construction">Construction</option>
              <option value="pharma">Pharmaceutical</option>
              <option value="textile">Textile</option>
            </select>
            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px]" />
          </label>

          <label>
            <span className="sr-only">Company</span>
            <input className={inputClass} type="text" name="company" placeholder="Company" />
          </label>
          <label>
            <span className="sr-only">Title</span>
            <input className={inputClass} type="text" name="title" placeholder="Title" />
          </label>

          <label>
            <span className="sr-only">First name</span>
            <input className={inputClass} type="text" name="firstName" placeholder="First Name *" required />
          </label>
          <label>
            <span className="sr-only">Last name</span>
            <input className={inputClass} type="text" name="lastName" placeholder="Last Name *" required />
          </label>

          <label>
            <span className="sr-only">City</span>
            <input className={inputClass} type="text" name="city" placeholder="City *" required />
          </label>
          <label>
            <span className="sr-only">ZIP</span>
            <input className={inputClass} type="text" name="zip" placeholder="ZIP *" required />
          </label>

          <label>
            <span className="sr-only">Phone</span>
            <input className={inputClass} type="tel" name="phone" placeholder="Phone *" required />
          </label>
          <label>
            <span className="sr-only">Email</span>
            <input className={inputClass} type="email" name="email" placeholder="Email *" required />
          </label>

          <label className="sm:col-span-2">
            <span className="sr-only">Message</span>
            <textarea
              className="min-h-[112px] w-full resize-y rounded-[5px] border border-[#dfe4e8] bg-white px-4 py-3 text-[12px] text-[#222] outline-none placeholder:text-[#222] focus:border-[#16847d] focus:ring-2 focus:ring-[#16847d]/10"
              name="message"
              placeholder="Message *"
              required
            />
          </label>

          <label className="sm:col-span-2 flex cursor-pointer items-start gap-3 text-[10.5px] leading-[1.45] text-[#333]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#16847d]"
              required
            />
            <span>
              I agree to be contacted regarding my enquiry and consent to the use of my submitted information.
            </span>
          </label>

          {submitted && (
            <p className="sm:col-span-2 text-[12px] font-bold text-[#16847d]" role="status">
              Thank you. Your message has been submitted.
            </p>
          )}

          <button
            type="submit"
            className="mt-1 h-[42px] w-fit rounded-full bg-[#101010] px-8 text-[12px] font-bold text-white transition hover:bg-[#16847d]"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Form