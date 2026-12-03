import type { Metadata } from "next";
import { PROJECTS_SUMMARY } from "@/data/projects-summary";
import ProjectsClient from "./ProjectsClient";

const projectTitles = PROJECTS_SUMMARY.map((project) => project.title).join(", ");

export const metadata: Metadata = {
  title: "Projects",
  description: `Product Engineer & Designer 포트폴리오 프로젝트 — ${projectTitles}.`,
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
