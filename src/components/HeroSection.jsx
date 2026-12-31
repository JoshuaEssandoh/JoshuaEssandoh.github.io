import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col
        items-center justify-center px-4 pt-28 pb-32"
    >
      <div className="container max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight">
          <span className="inline-block motion-safe:animate-fade-in">
            Hi, I'm{" "}
          </span>

          <span className="inline-block text-primary motion-safe:animate-fade-in-delay-1 text-glow">
            Joshua{" "}
          </span>

          <span className="motion-safe:animate-fade-in-delay-2">Essandoh</span>
        </h1>
        <p
          className="mt-6 text-lg md:text-xl text-foreground/75
            max-w-2xl mx-auto leading-relaxed
            motion-safe:animate-fade-in-delay-3"
        >
          I build modern, responsive web experiences using JavaScript, React,
          and Tailwind CSS.
        </p>

        <div
          className="mt-8 flex flex-col sm:flex-row
  items-center justify-center gap-4
  motion-safe:animate-fade-in-delay-4"
        >
          <a href="#projects" className="cosmic-button">
            View My Work
          </a>

          <a
            href="#contact"
            className="px-6 py-2 rounded-full border border-primary
    text-primary font-medium transition-all duration-300
    hover:bg-primary hover:text-primary-foreground
    hover:scale-105 active:scale-95"
          >
            Contact Me
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2
  flex flex-col items-center gap-2
  text-foreground/70 hover:text-primary transition-colors"
      >
        <span className="text-sm">Scroll</span>

        <ArrowDown
          size={20}
          className="text-primary motion-safe:animate-float"
        />
      </a>
    </section>
  );
}
