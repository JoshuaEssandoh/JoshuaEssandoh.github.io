import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
/*
We've created an array containing six JavaScript objects. Each object has two properties.
- name — What the user sees.
- href — Where clicking the link takes them.
*/
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  // IsScrolled - Stores the current scroll state
  //setIsScrolled Function that updates that state
  //useState - React Hook that creates state
  //false initial value
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  //isMenuOpen - whether Mobile menu is open
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    //if user scrolls past 100 pixels, IsScrolled would be true

    handleScroll();
    //checks position
    window.addEventListener("scroll", handleScroll);
    //trigger handleScroll whenever users scroll

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  useEffect(() => {
  const desktop = window.matchMedia("(min-width: 1024px)");

  const handleResize = () => {
    if (desktop.matches) {
      setIsMenuOpen(false);
    }
  };

  desktop.addEventListener("change", handleResize);

  return () => {
    desktop.removeEventListener("change", handleResize);
  };
}, []);
  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-500",
        isScrolled
          ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
          : "py-5",
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <a
          href="#home"
          className="text-xl font-bold transition-transform duration-300 hover:scale-105"
        >
          Joshua
          <span className="text-primary text-glow"> Essandoh</span>
        </a>
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-foreground/80 hover:text-primary
            transition-colors duration-300
            after:absolute after:bottom-[-4px] after:left-0
            after:h-0.5 after:w-full after:bg-primary
            after:scale-x-0 hover:after:scale-x-100
            after:origin-left after:transition-transform after:duration-300"
            >
              {item.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            className={cn(
              "lg:hidden p-2 cursor-pointer rounded-full",
              "transition-all duration-300 hover:bg-primary/10",
              isMenuOpen
                ? "text-primary rotate-90"
                : "text-foreground rotate-0",
            )}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            ref={menuButtonRef}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden absolute top-full left-0 w-full",
          "bg-background/95 backdrop-blur-md shadow-md",
          "transition-all duration-300",
          isMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-2",
        )}
      >
        <div className="flex flex-col items-center gap-6 py-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg text-foreground/80 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
