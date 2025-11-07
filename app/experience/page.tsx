"use client"
import Navigation from "@/components/navigation"
import Experience from "@/components/experience"
import Footer from "@/components/footer"

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main className="pt-20">
        <Experience fullPage />
      </main>
      <Footer />
    </div>
  )
}
