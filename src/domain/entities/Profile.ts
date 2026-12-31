export type SocialIcon = 'github' | 'linkedin' | 'mail' | 'file';

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

export interface ProfileMetric {
  label: string;
  value: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  resumeUrl: string;
  socials: SocialLink[];
  metrics: ProfileMetric[];
  skillGroups: SkillGroup[];
  education: EducationItem;
  certifications: string[];
  languages: string[];
}
