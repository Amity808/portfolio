"use client"

import type React from "react"

import { Github, ExternalLink } from "lucide-react"

interface ProjectsProps {
  fullPage?: boolean
}

const projects = [
  {
    title: "TimePay",
    description: "Secure fintech payment processing API built with Rust and Axum. Features JWT authentication, Paystack integration for fund transfers and virtual account creation, webhook processing with HMAC signature verification, and comprehensive transaction management.",
    tech: ["Rust", "Axum", "MySQL", "Paystack", "JWT", "Webhooks"],
    featured: true,
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    title: "Waste-Insure",
    description: "Waste rewarding management system DApp - Winner of multiple hackathon competitions",
    tech: ["Blockchain", "Smart Contracts", "React", "Web3"],
    featured: true,
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    title: "AI ChatGPT3 Summarizer",
    description: "Website AI summarizer powered by ChatGPT-3. Extract key insights from any webpage in seconds.",
    tech: ["React", "Next.js", "OpenAI API", "Tailwind CSS"],
    featured: true,
    links: {
      live: "https://summarizer-wbapp.vercel.app/",
      github: "#",
    },
  },
  {
    title: "Freelancing Platform",
    description: "Full-stack freelancing marketplace with user profiles, project listings, and messaging.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    title: "Assessment LMS Platform",
    description: "Learning management system with 3,000+ active users. Features skill testing and progress tracking.",
    tech: ["React", "Python", "Django", "PostgreSQL"],
    links: {
      live: "#",
      github: "#",
    },
  },
]

export default function Projects({ fullPage }: ProjectsProps) {
  return (
    <section id="projects" className={`py-20 px-6 ${fullPage ? "bg-background" : "bg-card"}`}>
      <div className={`${fullPage ? "max-w-5xl" : "max-w-6xl"} mx-auto`}>
        <h2 className={`${fullPage ? "text-4xl" : "text-4xl"} font-bold mb-16`}>Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project, idx) => (
              <div
                key={idx}
                className="group relative p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 stagger-item"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative">
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium stagger-item"
                        style={{ "--animation-order": i } as React.CSSProperties}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.links.live}
                      className="flex items-center gap-2 text-primary hover:text-accent transition-all duration-300 text-sm font-medium hover:gap-3"
                    >
                      View Live <ExternalLink size={16} />
                    </a>
                    <a
                      href={project.links.github}
                      className="flex items-center gap-2 text-primary hover:text-accent transition-all duration-300 text-sm font-medium hover:gap-3"
                    >
                      Code <Github size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 stagger-item hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors duration-300"
                    >
                      {tech}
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
