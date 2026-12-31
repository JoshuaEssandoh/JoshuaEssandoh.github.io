import { Github, Instagram, Linkedin, Mail } from "lucide-react";

const email = "jessandoh7@vt.edu";
const profiles = [
  { name: "GitHub", icon: Github, url: "https://github.com/JoshuaEssandoh" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/joshua-essandoh-39411228a/" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/slim.jxsh" },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-24 text-center">
      <h2 className="mb-4 text-3xl font-bold md:text-4xl">
        Get In <span className="text-primary text-glow">Touch</span>
      </h2>
      <p className="mx-auto mb-8 max-w-lg text-foreground/75">
        Have a project in mind or want to collaborate? I'd love to hear from you.
      </p>

      <div className="flex flex-col items-center gap-4">
        <a
          href={`mailto:${email}`}
          className="cosmic-button group inline-flex items-center gap-2"
        >
          <Mail aria-hidden="true" size={20} className="motion-safe:transition-transform motion-safe:group-hover:rotate-12" />
          Say Hello
        </a>
        <span className="select-all text-foreground/80">{email}</span>

        <div className="mt-2 flex gap-4">
          {profiles.map(({ name, icon: Icon, url }) => (
            <a
              key={name}
              href={url}
              aria-label={name + " profile"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary/10 p-3 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Icon size={22} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
