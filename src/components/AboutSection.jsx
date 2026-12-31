import { Code, Palette, Lightbulb } from "lucide-react";
const highlights = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Building responsive websites using React, JavaScript, and Tailwind CSS.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Exploring layouts, typography, and accessible interface design.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Breaking complex problems into smaller, manageable solutions.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary text-glow">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-semibold">A Little About Me</h3>

            <p className="text-foreground/75 leading-relaxed">
              I'm Joshua, a developer who enjoys turning ideas into functional
              and engaging digital experiences.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              I'm currently expanding my knowledge of React, JavaScript, and
              modern web development through hands-on projects.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              I enjoy exploring new technologies, solving problems, and finding
              ways to improve my skills.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary
    text-primary transition-all duration-300
    hover:bg-primary hover:text-primary-foreground
    hover:scale-105"
              >
                View Resume
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="grid grid-cols-1 gap-6">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group gradient-border rounded-2xl p-6 card-hover text-left"
              >
                <div className="flex items-start gap-5">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Icon
                      className="text-primary transition-transform duration-300
  group-hover:rotate-12 group-hover:scale-110"
                      size={24}
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-2">{title}</h3>

                    <p className="text-foreground/75 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
