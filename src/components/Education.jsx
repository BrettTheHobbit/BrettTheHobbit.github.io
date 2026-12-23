import education from "../data/education"
import skills from "../data/skills"

const Education = () => {
  return (
    <section id="education" className="px-6 py-24 max-w-3xl mx-auto">
      <h2 className="text-3xl font-medium text-ink text-center mb-12">Education & Skills</h2>
      <ol className="space-y-10 mb-16">
        {education.map((entry) => (
          <li key={entry.degree}>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 mb-3">
              <h3 className="text-ink font-medium text-lg">
                {entry.degree} <span className="text-muted font-normal">· {entry.school}</span>
              </h3>
              <p className="text-sm text-muted">{entry.dates}</p>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-muted">
              {entry.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <dl className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.group}>
            <dt className="text-ink font-medium mb-2">{skill.group}</dt>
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