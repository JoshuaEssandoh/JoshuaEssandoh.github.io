import { Background } from "@/components/Background"
import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { AboutSection } from "@/components/AboutSection"
import { SkillsSection } from "@/components/SkillsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { ContactSection } from "@/components/ContactSection"
import { Footer } from "@/components/Footer";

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
      <Background />
      <Navbar />
      
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
