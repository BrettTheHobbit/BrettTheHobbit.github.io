import projects from "../data/projects"

const Projects = () => {
  return (
    <section id="projects" className="px-6 py-24 max-w-5xl mx-auto">
      <h2 className="text-3xl font-medium text-ink text-center mb-12">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article key={project.name} className="flex flex-col border bg-white border-line rounded-xl p-6">
            <h3 className="text-ink font-medium text-lg mb-2">{project.name}</h3>
            <p className="text-muted text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs px-2 py-1 border border-line text-muted rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            {project.links.length > 0 && (
              <div className="mt-auto pt-4 flex flex-wrap gap-4 text-sm">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline underline-offset-4 hover:text-accent-dark transition-colors"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects