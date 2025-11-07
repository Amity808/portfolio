"use client"

import { Github, Linkedin, Mail, MessageSquare } from "lucide-react"

interface ContactProps {
  fullPage?: boolean
}

export default function Contact({ fullPage }: ContactProps) {
  return (
    <section
      id="contact"
      className={`py-20 px-6 ${fullPage ? "bg-background" : "bg-background border-t border-border"}`}
    >
      <div className={`${fullPage ? "max-w-4xl" : "max-w-4xl"} mx-auto text-center`}>
        <h2 className={`${fullPage ? "text-4xl" : "text-4xl"} font-bold mb-6`}>Let's Connect</h2>
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="mailto:bolarinwamuhdsodiq0@gmail.com"
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <Mail size={20} /> Send Email
          </a>
          <a
            href="https://github.com/Amity808"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 font-medium transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <Github size={20} /> GitHub
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a href="tel:+2340967591527" className="text-muted-foreground hover:text-primary transition-colors">
            <MessageSquare size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/Amity808"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={24} />
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-sm text-muted-foreground">
          <p>📍 Ibadan, Nigeria</p>
          <p className="mt-2">📧 bolarinwamuhdsodiq0@gmail.com</p>
          <p className="mt-2">📱 +234 906 759 1527</p>
        </div>
      </div>
    </section>
  )
}
