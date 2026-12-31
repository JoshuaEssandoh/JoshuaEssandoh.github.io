import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/ThemeToggle"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience"},
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]
/*
We've created an array containing five JavaScript objects. Each object has two properties.
- name — What the user sees.
- href — Where clicking the link takes them.
*/
export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    // IsScrolled - Stores the current scroll state
    //setIsScrolled Function that updates that state
    //useState - React Hook that creates state
    //false initial value
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    //isMenuOpen - whether Mobile menu is open

    useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 100)
  }
  //if user scrolls past 11 pixels, IsScrolled would be true

  handleScroll()
  //checks position
  window.addEventListener("scroll", handleScroll)
  //trigger handleScroll whenever users scroll

  return () => window.removeEventListener("scroll", handleScroll)
}, [])
    return (
    <nav
        className={cn(
        "fixed top-0 w-full z-40 transition-all duration-500",
        isScrolled
            ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
            : "py-5"
        )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <a href="#home" className="text-xl font-bold">
          Joshua<span className="text-primary"> Essandoh</span>
        </a>
        <div className="hidden lg:flex items-center gap-8">
        {navItems.map((item) => (
        <a
            key={item.href}
            href={item.href}
            className="text-foreground/80 hover:text-primary transition-colors duration-300"
        >
        {item.name}
        </a>
        ))}
        </div>
        <div className="flex items-center gap-2">
        <ThemeToggle />

        <button
            type="button"
            className="lg:hidden p-2 text-foreground cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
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
                : "opacity-0 invisible -translate-y-2"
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
  )
}