"use client"
import Navigation from "@/components/navigation"
import About from "@/components/about"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main className="pt-20">
        <About fullPage />
      </main>
      <Footer />
    </div>
  )
}
