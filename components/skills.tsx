"use client"

import type React from "react"

interface SkillsProps {
  fullPage?: boolean
}

const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "Solidity", "Cairo"],
  Frontend: ["React.js", "Next.js", "Astro", "Tailwind CSS", "SCSS"],
  Backend: ["FastAPI", "Django REST", "Flask", "Node.js"],
  Blockchain: ["Smart Contracts", "DApps", "IPFS", "OpenZeppelin", "EVM Chains"],
  "Tools & DevOps": ["Git", "Docker", "AWS", "Database Design", "API Integration"],
}

export default function Skills({ fullPage }: SkillsProps) {
  return (
    <section id="skills" className={`py-20 px-6 ${fullPage ? "bg-background" : "bg-card border-t border-border"}`}>
      <div className={`${fullPage ? "max-w-5xl" : "max-w-6xl"} mx-auto`}>
        <h2 className={`${fullPage ? "text-4xl" : "text-4xl"} font-bold mb-16`}>Technical Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <div
              key={category}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 stagger-item"
              style={{ "--animation-order": idx } as React.CSSProperties}
            >
              <h3 className="text-lg font-semibold mb-4 text-primary">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
