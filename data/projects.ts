import type { Project } from "./project-types";
import { PROJECTS_SUMMARY } from "./projects-summary";
import { PROJECTS_DETAIL } from "./projects-detail";

export * from "./project-types";
export * from "./projects-summary";

/**
 * Server-only helper that merges lightweight summary metadata with full case study detail.
 * Do not import this function in `"use client"` components.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  const summary = PROJECTS_SUMMARY.find((p) => p.slug === slug);
  if (!summary) return undefined;

  const detail = PROJECTS_DETAIL[slug];
  if (!detail) return undefined;

  return { ...summary, ...detail };
}
