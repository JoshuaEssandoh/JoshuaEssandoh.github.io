import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  )

  function toggleTheme() {
    const dark = !isDarkMode
    document.documentElement.classList.toggle("dark", dark)
    setIsDarkMode(dark)
    localStorage.setItem("theme", dark ? "dark" : "light")
  }

  return (
    <button
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className={cn("cursor-pointer rounded-full p-2 hover:bg-primary/10 transition-colors",
        isDarkMode ? "text-yellow-300" : "text-blue-800")}
    >
      {isDarkMode ? <Sun /> : <Moon />}
    </button>
  )
}
