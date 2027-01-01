import { Code, Palette, Lightbulb } from "lucide-react";
const highlights = [
  { icon: Code, title: "Software engineering", description: "At Boeing, I containerized internal applications and tested tools in a custom emulator." },
  { icon: Palette, title: "Accessible design", description: "My team won first place at VTHacks 13 with a voice-powered reading assistant for visually impaired readers." },
  { icon: Lightbulb, title: "Applied research", description: "I’ve studied wireless signals, built an oyster detector and interviewed educators who teach in hospitals." },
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
            <h3 className="text-2xl font-semibold">Get to Know Me</h3>

            <p className="text-foreground/75 leading-relaxed">
              I’m a computer science student at Virginia Tech in Blacksburg, Virginia, expecting to graduate in December 2027. I’m interested in how people use AI in their everyday work.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              At Salisbury University, I took a computer vision model from training to a web app where researchers could upload video and review annotated frames.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              Outside the lab, I’ve managed a $16,000 chapter budget and organized leadership programs through the National Society of Black Engineers.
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
