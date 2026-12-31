import { Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Job Title",
    company: "Company Name",
    location: "City, State",
    period: "Month Year — Present",
    responsibilities: [
      "Describe your first major responsibility.",
      "Describe a project you contributed to.",
      "Describe a measurable accomplishment.",
    ],
    technologies: ["React", "JavaScript", "Git"],
  },
  {
    id: 2,
    role: "Previous Job Title",
    company: "Company Name",
    location: "City, State",
    period: "Month Year — Month Year",
    responsibilities: [
      "Describe your responsibilities.",
      "Describe something you accomplished.",
    ],
    technologies: ["Python", "SQL"],
  },
  {
    id: 3,
    role: "Previous Job Title",
    company: "Company Name",
    location: "City, State",
    period: "Month Year — Month Year",
    responsibilities: [
      "Describe your responsibilities.",
      "Describe something you accomplished.",
    ],
    technologies: ["Python", "SQL"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary text-glow">Experience</span>
        </h2>
        <div className="relative border-l-2 border-primary/30 ml-4">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="group relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-[9px] top-6
  w-4 h-4 rounded-full bg-primary
  shadow-[0_0_12px_var(--color-primary)]
  transition-transform duration-300
  group-hover:scale-125"
              />

              {/* Experience card */}
              <div className="gradient-border rounded-2xl p-6 text-left card-hover">
                <h3 className="text-xl font-semibold">{experience.role}</h3>

                <p className="text-primary font-medium">{experience.company}</p>

                <div className="flex flex-wrap gap-4 mt-2 text-sm text-foreground/60">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} />
                    {experience.period}
                  </span>

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {experience.location}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 list-disc pl-5">
                  {experience.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="text-foreground/75 leading-relaxed"
                    >
                      {responsibility}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium
      rounded-full bg-primary/10 text-primary
      border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
