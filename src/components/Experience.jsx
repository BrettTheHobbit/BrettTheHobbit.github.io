import experience from "../data/experience"

const Experience = () => {
  return (
    <section id="experience" className="px-6 py-24 max-w-3xl mx-auto">
      <h2 className="text-3xl font-medium text-white text-center mb-12">Experience</h2>
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.org}-${job.role}`}>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 mb-3">
              <h3 className="text-white font-medium text-lg">
                {job.role} <span className="text-gray-400 font-normal">· {job.org}</span>
              </h3>
              <p className="text-sm text-gray-400">{job.dates}</p>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience