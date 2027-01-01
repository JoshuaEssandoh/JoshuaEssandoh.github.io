import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div
        className="container mx-auto flex flex-col sm:flex-row
  items-center justify-between gap-4"
      >
        <div className="text-sm text-foreground/70 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-primary text-glow">Joshua Essandoh</span>. All
            rights reserved.
          </p>

          <p className="mt-1 text-xs text-foreground/50">
            Built with React and Tailwind CSS.
          </p>
        </div>
        <a
          href="#home"
          className="group flex items-center gap-2
  text-sm font-medium text-foreground/70
  hover:text-primary transition-colors duration-300"
        >
          Back to top
          <span
            className="flex items-center justify-center
    rounded-full p-3 bg-primary/10
    group-hover:bg-primary/20 transition-colors"
          >
            <ArrowUp
              size={18}
              className="transition-transform duration-300
    group-hover:-translate-y-1"
            />
          </span>
        </a>
      </div>
    </footer>
  );
}
