import React from "react";
import Link from "next/link";
import { getFeaturedProjects, PROJECTS_SUMMARY } from "@/data/projects-summary";
import { SITE_CONFIG } from "@/data/profile";
import Footer from "./components/Footer";

export default function Home() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between page-animate">
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-12 md:px-12 md:pt-28 md:pb-12">
        <div className="flex w-full flex-col justify-between gap-9 md:flex-row md:items-end md:gap-12">
          <div className="space-y-4 sm:space-y-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.38em] text-emerald-400 sm:tracking-[0.48em]">
              {SITE_CONFIG.role}
            </div>

            <h1 className="text-[3.2rem] font-black leading-[0.9] tracking-[-0.055em] sm:text-7xl md:text-[6.2rem] lg:text-[7rem]">
              Beyond the <br />
              <span className="bg-gradient-to-r from-blue-500 via-emerald-400 to-purple-500 bg-clip-text italic text-transparent">
                Default.
              </span>
            </h1>

            <div className="flex items-center gap-3.5 pt-2 sm:gap-4 sm:pt-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 shrink-0 bg-blue-500 sm:w-9"
              />
              <p className="text-lg leading-snug tracking-tight sm:text-2xl md:text-[1.7rem]">
                <span className="font-light text-gray-400">문제를 </span>
                <span className="font-black text-white">정의하고,</span>{" "}
                <br className="sm:hidden" />
                <span className="font-light text-gray-400">작동하는 </span>
                <span className="font-black text-white">
                  제품까지<span className="text-blue-500">.</span>
                </span>
              </p>
            </div>
          </div>

          <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-4 md:pb-1.5">
            <Link
              href="/projects"
              className="group relative flex items-center justify-center overflow-hidden bg-white px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.28em] text-black transition-all hover:bg-blue-600 hover:text-white active:scale-95 sm:px-10 sm:py-4 sm:tracking-[0.35em]"
            >
              <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1.5">
                Enter View
              </span>
              <span className="absolute right-4 opacity-0 transition-all duration-300 group-hover:right-3.5 group-hover:opacity-100 sm:right-6 sm:group-hover:right-5">
                →
              </span>
            </Link>
            <Link
              href="/about"
              className="flex items-center justify-center border border-white/15 bg-black/45 px-5 py-3.5 text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-gray-300 backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/[0.06] hover:text-white active:scale-95 sm:px-7 sm:py-4 sm:tracking-[0.28em]"
            >
              About
            </Link>
          </div>
        </div>

        {/* Featured Projects Strip */}
        <section
          aria-label="Featured projects"
          className="mt-10 border-t border-white/10 pt-5 sm:mt-14 md:mt-16"
        >
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-emerald-400">
              Featured Projects {"//"} 0{featuredProjects.length}
            </span>
            <Link
              href="/projects"
              className="text-[10px] font-mono uppercase tracking-[0.22em] text-gray-400 transition-colors hover:text-white"
            >
              All {PROJECTS_SUMMARY.length} Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {featuredProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col justify-between gap-2 border border-white/10 bg-zinc-950/75 p-3.5 backdrop-blur-sm transition-colors hover:border-blue-500/45 hover:bg-zinc-950/90 sm:p-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                    <span className="text-blue-400">0{idx + 1}</span>
                    <span className="truncate text-gray-500">
                      {project.category}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white transition-colors group-hover:text-blue-400 sm:text-[15px]">
                    {project.title}
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-gray-400">
                    {project.description}
                  </p>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 transition-all group-hover:translate-x-0.5 group-hover:text-white">
                  Case Study →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer variant="home" />
    </div>
  );
}
