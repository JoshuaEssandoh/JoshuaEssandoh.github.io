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
      className={cn("fixed right-5 top-5 z-50 cursor-pointer rounded-full p-3 hover:bg-primary/10",
        isDarkMode ? "text-yellow-300" : "text-blue-800")}
    >
      {isDarkMode ? <Sun /> : <Moon />}
    </button>
  )
}
