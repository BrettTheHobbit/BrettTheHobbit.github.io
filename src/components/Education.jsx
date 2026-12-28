import education from "../data/education"
import skills from "../data/skills"
import SectionHeading from "./SectionHeading"

const Education = () => {
  return (
    <section id="education" className="max-w-5xl mx-auto px-6 py-12">
      <SectionHeading number="04" label="Education & skills" title="What I've studied and use" />
      <ol className="max-w-3xl space-y-10 mb-16">
        {education.map((entry) => (
          <li key={entry.degree} className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1">
            <p className="font-mono text-sm text-muted sm:pt-1">{entry.dates}</p>
            <div>
              <h3 className="text-ink font-medium text-lg">
                {entry.degree} <span className="text-muted font-normal">· {entry.school}</span>
              </h3>
              <ul className="list-disc pl-5 mt-3 space-y-2 text-muted">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <dl className="max-w-3xl space-y-6">
        {skills.map((skill) => (
          <div key={skill.group} className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-2">
            <dt className="font-mono text-sm text-muted sm:pt-1">{skill.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span key={item} className="text-xs px-2 py-1 border border-line text-muted rounded-full">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Education