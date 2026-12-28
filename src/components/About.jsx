import SectionHeading from "./SectionHeading"

const About = () => {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-12">
      <SectionHeading number="01" label="About" title="A bit about me" />
      <div className="max-w-2xl space-y-4 text-muted">
        <p>
          I spent five years at Queen's studying computer science with a focus on AI. Along the way
          I wrote code at TD, worked as a business analyst at Global Affairs Canada, and built a full
          website for a local contractor as a freelancer.
        </p>
        <p>
          Those jobs taught me that the hardest part is rarely the code. It's understanding what
          the people relying on it actually need. That's what drew me to Smith's Master of
          Management Analytics, where I'm also class president.
        </p>
        <p>
          On the research side, I co-wrote a paper on retrieval-augmented generation
          with <a href="https://qmind.ca" target="_blank" rel="noreferrer" className="text-accent underline">QMind</a> that
          we presented at CUCAI, and my undergraduate thesis, supervised by Dr. Hu, tested how well
          explainable AI methods hold up when diagnosing epilepsy from EEG data.
        </p>
        <p>
          Away from a screen, I'm usually taking photos, working on digital art, or losing at chess.
        </p>
      </div>
    </section>
  )
}

export default About