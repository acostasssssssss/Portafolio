export interface MilestoneMetric {
  label: string;
  value: string;
}

export interface Milestone {
  id: string;
  order: number;
  year: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  metrics?: MilestoneMetric[];
}
