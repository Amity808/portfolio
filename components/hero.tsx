"use client"

import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-card to-background">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-in-up">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              ✨ Multiple Hackathon Winner
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-balance">
            Bolarinwa
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Muhdsodiq</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-4 max-w-2xl">Software Engineer • Program Manager</p>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            Building full-stack applications with blockchain expertise. Specialized in smart contracts, DApps, and
            high-performance APIs. Passionate about creating seamless user experiences at scale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 active:scale-95 inline-flex items-center gap-2 w-fit"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 active:scale-95 inline-flex items-center gap-2 w-fit"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
