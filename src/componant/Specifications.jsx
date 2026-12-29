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
      className="h-full w-full"
    >
      <g fill="none" stroke="#202020" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="84,74 84,128 131,155 178,128 178,74 131,47" />
        <circle cx="131" cy="101" r="28" />
        <line x1="131" y1="47" x2="131" y2="20" />
        <line x1="178" y1="128" x2="207" y2="145" />
        <line x1="178" y1="74" x2="207" y2="57" />
        <line x1="84" y1="128" x2="55" y2="145" />
        <line x1="84" y1="74" x2="55" y2="57" />
      </g>
      <g fill="#202020" fontFamily="Arial, sans-serif" fontWeight="700">
        <text x="112" y="25" fontSize="23">NH₂</text>
        <text x="202" y="55" fontSize="23">OCH₃</text>
        <text x="185" y="151" fontSize="16">SO₂ CH₂ CH₂ OSO₃H</text>
        <text x="25" y="151" fontSize="23">H₃C</text>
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
            <article
              key={`${product.formula}-${index}`}
              className="grid items-center gap-6 md:grid-cols-[minmax(220px,290px)_1fr_minmax(220px,290px)] md:gap-10"
            >
              <div className={`${pictureOnLeft ? 'md:order-1' : 'md:order-3'} grid aspect-[1.4/1] place-items-center overflow-hidden rounded-lg bg-white p-4`}>
                <ChemicalStructure />
              </div>

              <div className={`${pictureOnLeft ? 'md:order-2' : 'md:order-1'} text-white`}>
                <h2 className="text-[22px] font-black leading-[1.15] sm:text-[24px]">
                  {product.name}
                  <br />
                  {product.formulaName}
                </h2>
                <p className="mt-5 text-[12px] font-semibold leading-relaxed sm:text-[13px]">
                  Chemical Formula: {product.formula}
                </p>
                <p className="mt-5 max-w-[420px] text-[12px] font-medium leading-[1.7] text-white/85 sm:text-[13px]">
                  {product.description}
                </p>
              </div>

              <div className={`${pictureOnLeft ? 'md:order-3' : 'md:order-2'} border-l-0 text-white md:border-l md:border-white/10 md:pl-8`}>
                <h3 className="text-[18px] font-black sm:text-[20px]">Technical Specification</h3>
                <dl className="mt-4 space-y-4 text-[12px] font-medium leading-[1.45] sm:text-[13px]">
                  <div>
                    <dt className="uppercase">Synonyms</dt>
                    <dd className="mt-1 leading-[1.5]">
                      1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE
                      <br />
                      SULPHATE ESTER
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase">Molecular Weight</dt>
                    <dd className="mt-1">281</dd>
                  </div>
                  <div>
                    <dt className="uppercase">Physical Appearance</dt>
                    <dd className="mt-1">WHITE TO GREY COLOURED (DRY MATERIAL)</dd>
                  </div>
                </dl>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}

export default Specifications
