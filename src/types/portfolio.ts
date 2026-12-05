export interface Profile {
  name: string;
  monogram: string;
  headlineLines: [string, string, string];
  disciplineLabel: string;
  editionLabel: string;
  degree: string;
  institution: string;
  expectedGraduation: string;
  cgpa: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  demoFolderUrl: string;
  resumeUrl: string;
  heroSummary: string;
  aboutLead: string;
  aboutParagraphs: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  roleNote: string;
  summary: string;
  highlightsLabel?: string;
  highlights: string[];
  engineeringFocus?: string[];
  futureDevelopment?: string[];
  technologies: string[];
  posterUrl: string;
  posterAlt: string;
  videoSrc?: string;
  videoDurationLabel?: string;
  externalDemoUrl?: string;
  externalDemoLabel?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface AdditionalProject {
  title: string;
  category: string;
  description: string;
  liveUrl: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export interface AchievementItem {
  index: string;
  title: string;
  context: string;
  description: string;
  linkUrl: string;
  linkLabel: string;
}

export interface CertificationItem {
  index: string;
  issuer: string;
  title: string;
  completionNote: string;
  kindLabel: string;
  completionDate?: string;
  activities?: string[];
  verificationUrl?: string;
}
