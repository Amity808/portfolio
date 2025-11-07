"use client"
import Navigation from "@/components/navigation"
import Skills from "@/components/skills"
import Footer from "@/components/footer"

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main className="pt-20">
        <Skills fullPage />
      </main>
      <Footer />
    </div>
  )
}
