"use client"

import { ArrowRight } from "lucide-react"

interface AboutProps {
  fullPage?: boolean
}

export default function About({ fullPage }: AboutProps) {
  return (
    <section id="about" className={`${fullPage ? "py-20" : "py-20"} px-6 bg-background`}>
      <div className={`${fullPage ? "max-w-4xl" : "max-w-6xl"} mx-auto`}>
        <div className={fullPage ? "space-y-8" : "grid md:grid-cols-3 gap-8"}>
          {!fullPage && (
            <div className="md:col-span-1">
              <h2 className="text-3xl font-bold mb-4">About</h2>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Blockchain & Fullstack Development</p>
                <p>Ibadan, Nigeria</p>
              </div>
            </div>
          )}

          {fullPage && (
            <div>
              <h2 className="text-4xl font-bold mb-12">About Me</h2>
            </div>
          )}

          <div className={fullPage ? "space-y-6" : "md:col-span-2 space-y-6"}>
            <p className="text-lg leading-relaxed">
              I'm a passionate full-stack developer with deep expertise in blockchain engineering and Web3 technologies.
              My journey combines strong backend fundamentals with modern frontend frameworks, enabling me to build
              complete solutions from smart contracts to polished user interfaces.
            </p>

            <p className="text-lg leading-relaxed">
              With experience at leading tech organizations and multiple hackathon victories, I've developed a proven
              ability to ship features quickly while maintaining code quality. I excel at API integration, system
              optimization, and mentoring junior developers.
            </p>

            <p className="text-lg leading-relaxed">
              Currently focused on building scalable DApps and marketplaces with strong emphasis on user experience and
              performance optimization.
            </p>

            <div className="pt-4">
              <a
                href="/contact"
                className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2"
              >
                Let's work together <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
