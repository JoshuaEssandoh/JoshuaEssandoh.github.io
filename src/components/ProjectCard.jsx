import { ExternalLink, Github } from "lucide-react"

export function ProjectCard({ project }) {
  return (
    <article
      className="group bg-card rounded-2xl overflow-hidden
      border border-border card-hover flex flex-col text-left"
    >

      {project.image && <div className="aspect-video overflow-hidden bg-primary/10">


    <img
      src={project.image}
      alt={`${project.title} preview`}
      loading="lazy"
      className="w-full h-full object-cover
      transition-transform duration-500
      group-hover:scale-110"
    />
  </div>}

<div className="p-6 flex flex-col flex-1">

  <div className="flex flex-wrap gap-2 mb-4">
    {project.tags.map((tag) => (
      <span
        key={tag}
        className="px-3 py-1 text-xs font-medium
        rounded-full bg-primary/10 text-primary
        border border-primary/20"
      >
        {tag}
      </span>
    ))}
  </div>

  <h3
    className="text-xl font-semibold mb-3
    group-hover:text-primary transition-colors"
  >
    {project.title}
  </h3>

  <p className="text-foreground/70 leading-relaxed">
    {project.description}
  </p>
  <div className="flex flex-wrap items-center gap-5 mt-auto empty:hidden pt-6">

  {project.demoUrl && (
    <a
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm
      text-foreground/75 hover:text-primary transition-colors"
    >
      <ExternalLink size={18} />
      Live Demo
    </a>
  )}

  {(project.githubLinks ?? (project.githubUrl ? [{ label: "GitHub", url: project.githubUrl }] : [])).map(({ label, url }) => (
    <a
      key={url}
      href={url}
      aria-label={project.title + " on GitHub (" + label + ")"}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm text-foreground/75 hover:text-primary transition-colors"
    >
      <Github size={18} aria-hidden="true" />
      {label}
    </a>
  ))}

</div>

</div>



    </article>
  )
}