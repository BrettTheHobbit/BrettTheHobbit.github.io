const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <p className="text-sm uppercase tracking-widest text-muted mb-3">Hi, I'm</p>
      <h1 className="text-5xl font-medium text-ink mb-4">Brett Hobbs</h1>
      <p className="text-xl text-ink mb-6">Computer scientist turning data into decisions</p>
      <p className="text-muted max-w-xl mb-4 text-balance">
        I studied computer science at Queen's, specialising in AI, and I'm now doing a Master of
        Management Analytics at Smith School of Business. I like the space where code, data and
        business problems meet.
      </p>
      <p className="text-sm text-ink mb-8">
        Currently looking for an analytics internship as part of my MMA.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a href="#projects" className="px-6 py-3 bg-accent text-paper rounded-lg text-sm font-medium">
          View my work
        </a>
        <a href="#contact" className="px-6 py-3 border border-ink text-ink rounded-lg text-sm font-medium">
          Get in touch
        </a>
        <a href="/Brett_Hobbs_Resume.pdf" target="_blank" rel="noreferrer"
          className="px-6 py-3 border border-ink text-ink rounded-lg text-sm font-medium">
          Résumé
        </a>
      </div>
    </section>
  )
}

export default Hero