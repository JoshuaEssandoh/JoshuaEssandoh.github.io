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
  return (
    <nav className="fixed top-0 w-full z-40 py-5">
      <div className="container mx-auto flex items-center justify-between">
        <a href="#home" className="text-xl font-bold">
          Joshua<span className="text-primary"> Essandoh</span>
        </a>
        <div className="hidden md:flex space-x-8 mr-16">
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
      </div>
    </nav>
  )
}