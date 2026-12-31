export type ProjectCategory = 'Backend' | 'Full-Stack' | 'Systems' | 'DevTools';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectRepo {
  label: string;
  url: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  architectureHighlights: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  repos: ProjectRepo[];
  demoUrl?: string;
  images?: ProjectImage[];
  privacyNote?: string;
  accentColor: string;
  year: string;
}
