import experience from "../data/experience"
import SectionHeading from "./SectionHeading"

const Experience = () => {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-12">
      <SectionHeading number="02" label="Experience" title="Where I've worked" />
      <ol className="max-w-3xl space-y-10">
        {experience.map((job) => (
          <li key={`${job.org}-${job.role}`} className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1">
            <p className="font-mono text-sm text-muted sm:pt-1">{job.dates}</p>
            <div>
              <h3 className="text-ink font-medium text-lg">
                {job.role} <span className="text-muted font-normal">· {job.org}</span>
              </h3>
              <ul className="list-disc pl-5 mt-3 space-y-2 text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience