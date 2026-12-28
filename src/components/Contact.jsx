import SectionHeading from "./SectionHeading"

const Contact = () => {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 pt-12 pb-24">
      <SectionHeading number="05" label="Contact" title="Let's talk" />
      <p className="text-muted mb-8 max-w-2xl">
        Whether you want to discuss an opportunity, collaborate on a project, or just say hi — feel free to reach out.
      </p>
      <div className="flex flex-wrap gap-6">
        <a href="mailto:brett.hobbs@queensu.ca" className="text-accent underline">Brett.Hobbs@queensu.ca</a>
        <a href="https://github.com/BrettTheHobbit" target="_blank" rel="noreferrer" className="text-accent underline">GitHub</a>
        <a href="https://linkedin.com/in/BrettHHobbs" target="_blank" rel="noreferrer" className="text-accent underline">LinkedIn</a>
      </div>
    </section>
  )
}

export default Contact