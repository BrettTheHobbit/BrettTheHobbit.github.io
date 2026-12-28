const label = "font-mono text-sm text-accent mb-2"
const tile = "bg-white border border-line rounded-2xl p-5 md:p-6"

const Hero = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-12 pb-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(8rem,auto)] grid-flow-dense gap-4">

        {/* Intro: the main pitch */}
        <div className={`${tile} col-span-2 lg:row-span-2 flex flex-col justify-center`}>
          <p className={label}>Brett Hobbs · open to internships</p>
          <h1 className="text-4xl md:text-5xl leading-tight mb-4 text-balance">
            Computer scientist turning data into decisions.
          </h1>
          <p className="text-muted mb-6">
            I studied computer science at Queen's, specialising in AI, and I'm now doing a Master
            of Management Analytics at Smith School of Business.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="px-5 py-2.5 bg-accent text-paper rounded-lg text-sm font-medium hover:bg-accent-dark transition-colors">
              View my work
            </a>
            <a href="/Brett_Hobbs_Resume.pdf" target="_blank" rel="noreferrer"
              className="px-5 py-2.5 border border-ink text-ink rounded-lg text-sm font-medium hover:bg-ink hover:text-paper transition-colors">
              Résumé
            </a>
          </div>
        </div>

        {/* Toolkit (swap for a photo later) */}
        <div className="lg:row-span-2 bg-ink text-paper rounded-2xl p-5 md:p-6 flex flex-col justify-end">
          <p className="font-mono text-sm text-accent-light mb-3">Toolkit</p>
          <ul className="font-serif text-xl space-y-1">
            <li>Python</li>
            <li>SQL</li>
            <li>Power BI</li>
            <li>PyTorch</li>
          </ul>
        </div>

        {/* Now */}
        <div className="bg-accent text-paper rounded-2xl p-5 md:p-6">
          <p className="font-mono text-sm mb-2">Now</p>
          <p className="font-serif text-2xl">Smith MMA</p>
          <p className="text-sm mt-1">4.0 GPA · class president</p>
        </div>

        {/* Previously */}
        <div className={tile}>
          <p className={label}>Previously</p>
          <ul className="text-sm space-y-1">
            <li>Global Affairs Canada</li>
            <li>TD Bank</li>
            <li>Freelance web dev</li>
          </ul>
        </div>

        {/* Featured project */}
        <div className={`${tile} col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4`}>
          <div>
            <p className={label}>Featured project</p>
            <p className="font-serif text-2xl mb-1">Explainable AI for EEG seizure detection</p>
            <p className="text-sm text-muted">
              SHAP was the most faithful, LIME the easiest to read and counterfactuals the most actionable.
            </p>
          </div>
          <a href="/Undergrad_Thesis_Brett_Hobbs.pdf" target="_blank" rel="noreferrer"
            className="link whitespace-nowrap">
            Read the thesis <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Off-screen */}
        <div className={tile}>
          <p className={label}>Off-screen</p>
          <p className="text-sm">Photography, digital art, and losing at chess.</p>
        </div>

      </div>
    </section>
  )
}

export default Hero