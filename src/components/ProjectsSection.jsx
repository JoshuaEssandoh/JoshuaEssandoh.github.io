import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio featuring dark mode, interactive backgrounds, and smooth animations.",
    image: null,
    tags: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    demoUrl: null,
    githubUrl:
      "https://github.com/JoshuaEssandoh/JoshuaEssandoh.github.io/tree/main",
  },
  {
    id: 2,
    title: "Project Two",
    description: "Add a description of your second project here.",
    image: null,
    tags: [],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 3,
    title: "Project Three",
    description: "Add a description of your third project here.",
    image: null,
    tags: [],
    demoUrl: null,
    githubUrl: null,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary text-glow">Projects</span>
        </h2>

        <p className="text-foreground/70 text-center max-w-2xl mx-auto mb-12">
          A collection of projects I've built while exploring new technologies
          and solving real-world problems.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/JoshuaEssandoh"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button inline-flex items-center gap-2 group"
          >
            View My GitHub
            <ArrowRight
              size={18}
              className="transition-transform duration-300
      group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
