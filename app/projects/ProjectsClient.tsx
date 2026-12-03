"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  PROJECT_FILTERS,
  PROJECT_SECTIONS,
  PROJECTS_SUMMARY,
} from "@/data/projects-summary";
import type { ProjectFilterCategory, ProjectSummary } from "@/data/project-types";
import ProjectVisualPreview from "../components/ProjectVisualPreview";
import YeobaekDownloadControl from "../components/YeobaekDownloadControl";
import Footer from "../components/Footer";

function ProjectActionBar({
  item,
  emphasizeCaseStudy = false,
}: {
  item: ProjectSummary;
  emphasizeCaseStudy?: boolean;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 sm:mt-6 sm:gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {item.githubUrl && (
          <a
            href={item.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-white"
          >
            GitHub ↗
          </a>
        )}
        {item.demoUrl && (
          <a
            href={item.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 transition-colors hover:text-blue-300"
          >
            Live Demo ↗
          </a>
        )}
        {item.downloadApiPath && item.releaseUrl ? (
          <YeobaekDownloadControl
            apiPath={item.downloadApiPath}
            releasesUrl={item.releaseUrl}
            variant="card"
          />
        ) : (
          item.releaseUrl && (
            <a
              href={item.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Releases ↗
            </a>
          )
        )}
        {item.notionUrl && (
          <a
            href={item.notionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400 transition-colors hover:text-purple-300"
          >
            Doc ↗
          </a>
        )}
      </div>

      <Link
        href={`/projects/${item.slug}`}
        className={
          emphasizeCaseStudy
            ? "inline-flex items-center gap-1.5 bg-white px-3.5 py-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-blue-600 hover:text-white"
            : "text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-300 transition-colors hover:text-white"
        }
      >
        Case Study →
      </Link>
    </div>
  );
}

function WideSpotlightCard({
  item,
  badgeLabel,
}: {
  item: ProjectSummary;
  badgeLabel?: string;
}) {
  return (
    <article className="group grid grid-cols-1 gap-6 border border-white/15 bg-zinc-950/80 p-5 transition-colors hover:border-blue-500/45 sm:p-6 lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:p-7">
      <Link
        href={`/projects/${item.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:col-span-6"
      >
        <ProjectVisualPreview project={item} variant="spotlight" />
      </Link>

      <div className="flex flex-col justify-between lg:col-span-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em]">
            {badgeLabel && (
              <span className="border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                {badgeLabel}
              </span>
            )}
            <span className="text-blue-400">{item.category}</span>
            <span className="text-gray-600">·</span>
            <span className="text-gray-400">{item.year}</span>
          </div>

          <div>
            <Link
              href={`/projects/${item.slug}`}
              className="inline-block focus:outline-none"
            >
              <h3 className="text-2xl font-black tracking-tight text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400 sm:text-3xl md:text-4xl">
                {item.title}
              </h3>
            </Link>
            <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">
              {item.description}
            </p>
          </div>

          <div className="border-l-2 border-blue-500/60 bg-white/[0.02] px-3.5 py-2.5">
            <div className="text-[9px] font-mono uppercase tracking-[0.24em] text-gray-500">
              Problem to Solve
            </div>
            <p className="mt-1 text-xs leading-relaxed text-gray-200">
              {item.problemSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {item.focusAreas.map((area) => (
              <span
                key={area}
                className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-gray-200"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <ProjectActionBar item={item} emphasizeCaseStudy />
      </div>
    </article>
  );
}

function FeaturedSecondaryCard({ item }: { item: ProjectSummary }) {
  return (
    <article className="group flex flex-col justify-between border border-white/12 bg-zinc-950/75 p-5 transition-colors hover:border-blue-500/45 sm:p-6">
      <div>
        <Link
          href={`/projects/${item.slug}`}
          className="mb-5 block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ProjectVisualPreview project={item} variant="card" />
        </Link>

        <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em]">
          <span className="text-blue-400">{item.category}</span>
          <span className="text-gray-600">·</span>
          <span className="text-gray-500">{item.status}</span>
        </div>

        <Link
          href={`/projects/${item.slug}`}
          className="inline-block focus:outline-none"
        >
          <h3 className="mb-2 text-2xl font-bold tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400 md:text-3xl">
            {item.title}
          </h3>
        </Link>

        <p className="mb-3.5 text-xs leading-relaxed text-gray-300 sm:text-sm">
          {item.description}
        </p>

        <div className="mb-4 border-l-2 border-white/20 bg-white/[0.02] px-3 py-2">
          <div className="text-[9px] font-mono uppercase tracking-[0.22em] text-gray-500">
            Problem
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-gray-300">
            {item.problemSummary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {item.focusAreas.map((area) => (
            <span
              key={area}
              className="border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono text-gray-300"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <ProjectActionBar item={item} emphasizeCaseStudy />
    </article>
  );
}

function ExperimentCard({ item }: { item: ProjectSummary }) {
  return (
    <article className="group flex flex-col justify-between border-b border-white/10 pb-7 sm:pb-8">
      <div>
        <Link
          href={`/projects/${item.slug}`}
          className="mb-5 block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ProjectVisualPreview project={item} variant="card" />
        </Link>

        <div className="mb-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500">
          {item.category}
        </div>

        <Link
          href={`/projects/${item.slug}`}
          className="inline-block focus:outline-none"
        >
          <h3 className="mb-2 text-xl font-bold tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400 md:text-2xl">
            {item.title}
          </h3>
        </Link>

        <p className="mb-2.5 text-xs leading-relaxed text-gray-300 sm:text-sm">
          {item.description}
        </p>

        <p className="text-[11px] leading-relaxed text-gray-500">
          {item.problemSummary}
        </p>
      </div>

      <ProjectActionBar item={item} />
    </article>
  );
}

export default function ProjectsClient() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All");
  const tabListRef = useRef<HTMLDivElement>(null);
  const [showRightFade, setShowRightFade] = useState(false);

  useEffect(() => {
    const el = tabListRef.current;
    if (!el) return;

    const updateFade = () => {
      setShowRightFade(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
    };

    updateFade();
    el.addEventListener("scroll", updateFade, { passive: true });
    window.addEventListener("resize", updateFade);
    return () => {
      el.removeEventListener("scroll", updateFade);
      window.removeEventListener("resize", updateFade);
    };
  }, []);

  const counts = useMemo(() => {
    const map: Record<ProjectFilterCategory, number> = {
      All: PROJECTS_SUMMARY.length,
      Featured: 0,
      "AI & Research": 0,
      "Technical Challenges": 0,
      "Other Experiments": 0,
    };
    for (const p of PROJECTS_SUMMARY) {
      map[p.filterCategory] += 1;
    }
    return map;
  }, []);

  const visibleSections = useMemo(() => {
    const sections =
      activeFilter === "All"
        ? PROJECT_SECTIONS
        : PROJECT_SECTIONS.filter((s) => s.filter === activeFilter);

    return sections.map((meta) => ({
      meta,
      items: PROJECTS_SUMMARY.filter((p) => p.section === meta.key),
    }));
  }, [activeFilter]);

  return (
    <div className="min-h-screen page-animate">
      <main className="mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-6 sm:pt-32 md:px-12 md:pt-40 md:pb-28">
        <header className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:gap-8 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-3 text-[10px] font-mono uppercase tracking-[0.35em] text-emerald-400 sm:mb-4 sm:tracking-[0.4em]">
              Product · AI / ML · Systems · 2026
            </div>
            <h1 className="text-5xl font-black uppercase leading-none tracking-tighter sm:text-6xl md:text-8xl lg:text-9xl">
              Projects<span className="text-blue-600">.</span>
            </h1>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
            사용자 문제 정의부터 데이터·AI 파이프라인 설계, 실제 작동하는 제품
            구현까지 수행한 작업물입니다. 대표 제품 3선과 연구·기술 도전·보조
            실험으로 우선순위를 구분했습니다.
          </p>
        </header>

        {/* Section Filter Tabs (Horizontal scroll strip on mobile with right fade cue) */}
        <div className="relative -mx-5 mb-12 border-y border-white/10 sm:mx-0 sm:mb-16">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Project sections"
            className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto px-5 py-3.5 sm:flex-wrap sm:px-0 sm:py-4"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex shrink-0 items-center gap-2 px-3.5 py-2 text-[11px] font-mono uppercase tracking-widest transition-all sm:px-4 ${
                    isSelected
                      ? "bg-white font-bold text-black"
                      : "border border-white/10 bg-white/[0.02] text-gray-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? "text-black/60" : "text-gray-600"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
          {showRightFade && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-black via-black/80 to-transparent sm:hidden"
            />
          )}
        </div>

        {/* Structured Sections */}
        <div className="space-y-20 sm:space-y-24">
          {visibleSections.map(({ meta, items }) => {
            if (items.length === 0) return null;

            return (
              <section key={meta.key} aria-labelledby={`section-${meta.key}`}>
                <div className="mb-8 flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:mb-10 md:flex-row md:items-end">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-blue-400">
                      Section {meta.index} {"//"} 0{items.length}
                    </div>
                    <h2
                      id={`section-${meta.key}`}
                      className="mt-1.5 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl md:text-4xl"
                    >
                      {meta.title}
                    </h2>
                  </div>
                  <p className="max-w-lg text-xs leading-relaxed text-gray-400 sm:text-sm md:text-right">
                    {meta.subtitle}
                  </p>
                </div>

                {meta.key === "featured" && (
                  <div className="space-y-6 sm:space-y-8">
                    {items[0] && (
                      <WideSpotlightCard
                        item={items[0]}
                        badgeLabel="Flagship Product"
                      />
                    )}
                    {items.length > 1 && (
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                        {items.slice(1).map((item) => (
                          <FeaturedSecondaryCard key={item.id} item={item} />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {(meta.key === "research" || meta.key === "technical") && (
                  <div className="space-y-6">
                    {items.map((item) => (
                      <WideSpotlightCard
                        key={item.id}
                        item={item}
                        badgeLabel={
                          meta.key === "research"
                            ? "Research Study"
                            : "Systems Deep-Dive"
                        }
                      />
                    ))}
                  </div>
                )}

                {meta.key === "other" && (
                  <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:gap-x-14">
                    {items.map((item) => (
                      <ExperimentCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
