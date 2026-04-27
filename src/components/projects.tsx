"use client";

import { MagicCard } from "./magic-card";
import { ExternalLink } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface Project {
  name: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    name: "SourceSauce AI Credibility Analyzer",
    description:
      "Chrome extension that scores the credibility of AI-cited sources in real time using RoBERTa, domain trust signals across 350+ sites, and content heuristics. Won Best AI Application at Hack@Davidson.",
    stack: ["Python", "FastAPI", "RoBERTa", "MongoDB Atlas", "Chrome Extension", "DigitalOcean"],
    live: "https://devpost.com/software/ai-cred",
  },
  {
    name: "FlowFund AI Investment Platform",
    description:
      "Full-stack system that analyzes user finances, computes real signals like savings rate and volatility, and generates a 0–100 investment readiness score with simulations and AI-backed recommendations.",
    stack: ["React", "Node.js", "Express", "MySQL", "Plaid", "Hugging Face", "Gemini"],
    live: "https://flowfund-ai.vercel.app/",
  },
  {
    name: "Meter Reading Automation App",
    description:
      "Replaced manual meter reads with automated capture — eliminating 83,000+ reads, improving billing speed by 50%, and reducing late payments. Projects $100M+ in annual savings at national scale.",
    stack: ["Java", "Android", "Python", "SQL", "REST APIs"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        {/* Section label */}
        <div className="mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#3b82f6]">
            Selected Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl">
            Projects
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <MagicCard key={project.name}>
              <div className="flex h-full flex-col p-6">
                {/* Header */}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#fafafa]">
                    {project.name}
                  </h3>
                  <div className="flex shrink-0 items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#52525b] transition-colors hover:text-[#a1a1aa]"
                        aria-label={`${project.name} source code`}
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#52525b] transition-colors hover:text-[#a1a1aa]"
                        aria-label={`${project.name} live demo`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="mb-6 flex-1 text-sm leading-relaxed text-[#a1a1aa]">
                  {project.description}
                </p>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#27272a] bg-[#18181b] px-2 py-0.5 text-xs text-[#71717a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  );
}
