import { ThemeToggle } from "@/components/ThemeToggle"
import { Background } from "@/components/Background"
import { Navbar } from "@/components/Navbar"

export function Home() {
  function moveGlow(event) {
    if (event.pointerType === "touch") return

    const page = event.currentTarget
    page.style.setProperty("--cursor-x", event.clientX + "px")
    page.style.setProperty("--cursor-y", event.clientY + "px")
    page.classList.add("glowing")
  }

  function hideGlow(event) {
    event.currentTarget.classList.remove("glowing")
  }

  return (
    <div
      onPointerMove={moveGlow}
      onPointerLeave={hideGlow}
      onPointerCancel={hideGlow}
      className="relative isolate min-h-screen overflow-x-hidden bg-background text-foreground"
    >
      <ThemeToggle />
      <Background />
      <Navbar />
    </div>
  )
}
