import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import ProjectsClient from "./ProjectsClient";

const projectTitles = PROJECTS.map((project) => project.title).join(", ");

export const metadata: Metadata = {
  title: "Archive",
  description: `${projectTitles} 등 Default_Plus 프로젝트 아카이브.`,
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
