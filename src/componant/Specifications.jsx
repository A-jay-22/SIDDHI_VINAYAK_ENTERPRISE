import { AnimatedWords } from './AnimatedText'
import InteractiveCard from './InteractiveCard'

const products = [
  {
    name: 'VINYL SULPHONE ESTER',
    formulaName: '(ACETANILIDE PARABASE)',
    formula: 'C10H11NO3S',
    description:
      'Vinyl Sulphone Ester, also known as Acetanilide Parabase, is a key intermediate in the production of reactive dyes.',
  },
  {
    name: 'VINYL SULPHONE ESTER',
    formulaName: '(ACETANILIDE PARABASE)',
    formula: 'C9H11NO3S',
    description:
      'This compound is commonly used in the textile industry to produce dyes that exhibit bright colors, durability, and superior fastness properties.',
  },
  {
    name: 'VINYL SULPHONE ESTER',
    formulaName: '(ACETANILIDE PARABASE)',
    formula: 'C10H11NO3S',
    description:
      'Vinyl Sulphone Ester is widely used as an intermediate in the manufacture of reactive dyes and specialty textile chemicals.',
  },
]

const ChemicalStructure = () => {
  return (
    <svg
      viewBox="0 0 260 190"
      role="img"
      aria-label="Chemical molecular structure"
      className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
    >
      <g fill="none" stroke="#202020" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <polygon className="mol-bond" points="84,74 84,128 131,155 178,128 178,74 131,47" />
        <circle className="mol-bond" style={{ transitionDelay: '180ms' }} cx="131" cy="101" r="28" />
        <line className="mol-bond" style={{ transitionDelay: '260ms' }} x1="131" y1="47" x2="131" y2="20" />
        <line className="mol-bond" style={{ transitionDelay: '320ms' }} x1="178" y1="128" x2="207" y2="145" />
        <line className="mol-bond" style={{ transitionDelay: '380ms' }} x1="178" y1="74" x2="207" y2="57" />
        <line className="mol-bond" style={{ transitionDelay: '440ms' }} x1="84" y1="128" x2="55" y2="145" />
        <line className="mol-bond" style={{ transitionDelay: '500ms' }} x1="84" y1="74" x2="55" y2="57" />
      </g>
      <g fill="#202020" fontFamily="Arial, sans-serif" fontWeight="700">
        <text className="mol-atom" x="112" y="25" fontSize="23">NH₂</text>
        <text className="mol-atom" style={{ transitionDelay: '630ms' }} x="202" y="55" fontSize="23">OCH₃</text>
        <text className="mol-atom" style={{ transitionDelay: '710ms' }} x="185" y="151" fontSize="16">SO₂ CH₂ CH₂ OSO₃H</text>
        <text className="mol-atom" style={{ transitionDelay: '790ms' }} x="25" y="151" fontSize="23">H₃C</text>
      </g>
    </svg>
  )
}

const Specifications = () => {
  return (
    <main id="specifications" className="min-h-screen scroll-mt-[132px] bg-[#101722] px-4 py-10 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-[1120px] space-y-9 sm:space-y-12">
        {products.map((product, index) => {
          const pictureOnLeft = index % 2 === 0

          return (
            <InteractiveCard
              key={`${product.formula}-${index}`}
              maxTilt={1.2}
              spotlightColor="rgba(45, 212, 191, 0.08)"
              className="grid items-center gap-6 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4 transition-all duration-300 hover:border-[#2db8b0]/30 hover:bg-white/[0.025] md:grid-cols-[minmax(220px,290px)_1fr_minmax(220px,290px)] md:gap-10 md:p-6"
            >
              <div
                data-reveal={pictureOnLeft ? 'left' : 'right'}
                className={`${pictureOnLeft ? 'md:order-1' : 'md:order-3'} group card-shine relative z-20 grid aspect-[1.4/1] place-items-center overflow-hidden rounded-lg bg-white p-4 shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(45,212,191,0.18)]`}
              >
                <ChemicalStructure />
              </div>

              <div className={`${pictureOnLeft ? 'md:order-2' : 'md:order-1'} relative z-20 text-white`}>
                <AnimatedWords
                  as="h2"
                  lines={[product.name, product.formulaName]}
                  shimmer="light"
                  lineBreakClass="block"
                  staggerMs={60}
                  className="text-[22px] font-black leading-[1.15] sm:text-[24px]"
                />
                <p
                  data-reveal="up"
                  style={{ transitionDelay: '130ms' }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#2db8b0]/30 bg-[#16847d]/15 px-3.5 py-1 text-[12px] font-semibold text-[#7ee8e1] sm:text-[13px]"
                >
                  <span>Chemical Formula:</span>
                  <strong className="tracking-wide text-white">{product.formula}</strong>
                </p>
                <p
                  data-reveal="up"
                  style={{ transitionDelay: '210ms' }}
                  className="mt-4 max-w-[420px] text-[12px] font-medium leading-[1.7] text-white/85 sm:text-[13px]"
                >
                  {product.description}
                </p>
              </div>

              <div
                data-reveal={pictureOnLeft ? 'right' : 'left'}
                style={{ transitionDelay: '160ms' }}
                className={`${pictureOnLeft ? 'md:order-3' : 'md:order-2'} relative z-20 border-l-0 text-white md:border-l md:border-white/10 md:pl-8`}
              >
                <h3 className="text-[18px] font-black text-[#67d5ce] sm:text-[20px]">
                  Technical Specification
                </h3>
                <dl className="mt-4 space-y-2.5 text-[12px] font-medium leading-[1.45] sm:text-[13px]">
                  <div className="-mx-2 rounded-md border-l-2 border-transparent px-2.5 py-1.5 transition-all duration-300 hover:border-[#67d5ce] hover:bg-white/[0.05]">
                    <dt className="text-[11px] font-bold tracking-wider text-white/65 uppercase">
                      Synonyms
                    </dt>
                    <dd className="mt-1 leading-[1.5]">
                      1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE
                      <br />
                      SULPHATE ESTER
                    </dd>
                  </div>
                  <div className="-mx-2 rounded-md border-l-2 border-transparent px-2.5 py-1.5 transition-all duration-300 hover:border-[#67d5ce] hover:bg-white/[0.05]">
                    <dt className="text-[11px] font-bold tracking-wider text-white/65 uppercase">
                      Molecular Weight
                    </dt>
                    <dd className="mt-1 font-bold text-[#7ee8e1]">281</dd>
                  </div>
                  <div className="-mx-2 rounded-md border-l-2 border-transparent px-2.5 py-1.5 transition-all duration-300 hover:border-[#67d5ce] hover:bg-white/[0.05]">
                    <dt className="text-[11px] font-bold tracking-wider text-white/65 uppercase">
                      Physical Appearance
                    </dt>
                    <dd className="mt-1">WHITE TO GREY COLOURED (DRY MATERIAL)</dd>
                  </div>
                </dl>
              </div>
            </InteractiveCard>
          )
        })}
      </section>
    </main>
  )
}

export default Specifications
