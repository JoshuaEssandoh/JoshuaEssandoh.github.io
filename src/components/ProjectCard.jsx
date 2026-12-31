import { ExternalLink, Github, Code } from "lucide-react"

export function ProjectCard({ project }) {
  return (
    <article
      className="group bg-card rounded-2xl overflow-hidden
      border border-border card-hover flex flex-col text-left"
    >

      <div className="aspect-video overflow-hidden bg-primary/10">

  {project.image ? (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      loading="lazy"
      className="w-full h-full object-cover
      transition-transform duration-500
      group-hover:scale-110"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center">
      <Code
        size={48}
        className="text-primary/50"
      />
    </div>
  )}

</div>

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
    group-hover
    :text-primary transition-colors"
  >
    {project.title}
  </h3>

  <p className="text-foreground/70 leading-relaxed mb-6">
    {project.description}
  </p>
  <div className="flex items-center gap-5 mt-auto">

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

  {project.githubUrl && (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm
      text-foreground/75 hover:text-primary transition-colors"
    >
      <Github size={18} />
      GitHub
    </a>
  )}

</div>

</div>



    </article>
  )
}