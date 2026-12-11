export type ProjectSection = "featured" | "research" | "technical" | "other";

export type ProjectFilterCategory =
  | "All"
  | "Featured"
  | "AI & Research"
  | "Technical Challenges"
  | "Other Experiments";

export type ProjectStatus = "Live" | "Active" | "Completed" | "In Progress";

export type ProjectAccent = "blue" | "emerald" | "purple" | "amber";

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface FlowNode {
  label: string;
  sublabel?: string;
}

export interface EngineeringDecision {
  topic: string;
  considered: string;
  chosen: string;
  rationale: string;
}

export interface ProblemContext {
  discovered: string;
  painPoint: string;
  value: string;
}

export interface ProductThinking {
  targetUser: string;
  targetExperience: string;
  featureCriteria: string;
}

export interface TroubleshootingItem {
  problem: string;
  cause?: string;
  considered?: string;
  solution: string;
  outcome?: string;
}

export interface RoadmapItem {
  phase: string;
  title: string;
  detail: string;
}

export interface LearningAndNextSteps {
  learnings: string[];
  limitations: string[];
}

export interface TechStackDetail {
  name: string;
  role: string;
}

/**
 * Lightweight summary metadata safe for client bundles (Home, Projects list, CommandPalette, VisualPreview).
 */
export interface ProjectSummary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  section: ProjectSection;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  status: ProjectStatus;
  accent: ProjectAccent;
  year: string;
  description: string;
  problemSummary: string;
  focusAreas: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  releaseUrl?: string;
  downloadApiPath?: string;
  notionUrl?: string;
}

/**
 * Server-only case study body loaded exclusively on /projects/[slug] (SSG).
 */
export interface ProjectDetailData {
  participation: string;
  overview: string;
  purpose: string;
  role: string;
  credits?: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  problem: ProblemContext;
  productThinking: ProductThinking;
  architectureFlow: FlowNode[];
  architecture: ArchitectureStep[];
  decisions: EngineeringDecision[];
  troubleshooting: TroubleshootingItem[];
  learningAndNextSteps: LearningAndNextSteps;
  roadmap?: RoadmapItem[];
  techStackDetails: TechStackDetail[];
}

export type Project = ProjectSummary & ProjectDetailData;

export interface ProjectSectionMeta {
  key: ProjectSection;
  filter: Exclude<ProjectFilterCategory, "All">;
  index: string;
  title: string;
  subtitle: string;
}
