export type Language = 'en' | 'fr';

export interface LocalizedText {
  en: string;
  fr: string;
}

export type ProficiencyLevel =
  | 'currently_using'
  | 'comfortable_with'
  | 'familiar_with'
  | 'currently_learning';

export interface SkillItem {
  id: string;
  name: string;
  proficiency: ProficiencyLevel;
  note?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: SkillItem[];
}

export type ProjectStatus =
  | 'completed'
  | 'in_progress'
  | 'in_development'
  | 'experimental'
  | 'planned';

export type MediaItemType = 'image' | 'video' | 'comparison';

export interface ProjectMediaItem {
  id: string;
  type: MediaItemType;
  title: LocalizedText;
  caption: LocalizedText;
  src?: string | LocalizedText;
  beforeSrc?: string;
  afterSrc?: string;
  beforeLabel?: LocalizedText;
  afterLabel?: LocalizedText;
  slotTag: LocalizedText;
}

export interface CodeExcerpt {
  id: string;
  filename: string;
  language: string;
  title: LocalizedText;
  description: LocalizedText;
  code: string;
}

export interface ProjectEvaluationMetric {
  id: string;
  metric: string | LocalizedText;
  definition: LocalizedText;
  statusValue: LocalizedText;
}

export interface ProjectPhaseBreakdown {
  completed: LocalizedText[];
  inProgress: LocalizedText[];
  planned: LocalizedText[];
}

export interface ProjectCaseStudy {
  id: string;
  indexLabel: string;
  title: LocalizedText;
  category: LocalizedText[];
  status: ProjectStatus;
  shortDescription: LocalizedText;
  coverImage?: string;
  coverVideo?: string;
  coverCaption: LocalizedText;
  coverIsIllustrative: boolean;
  diagramType?:
    | 'unet_mri'
    | 'ros2_nav'
    | 'flexdrive_3tier'
    | 'drone_agri_fire'
    | 'solar_tracker'
    | 'ppg_oximeter'
    | 'custom';
  overview: LocalizedText;
  problemAndMotivation?: LocalizedText;
  objectives?: LocalizedText[];
  architectureImage?: string | LocalizedText;
  architectureSummary: LocalizedText;
  architectureModules: {
    name: LocalizedText;
    detail: LocalizedText;
  }[];
  methodology?: LocalizedText[];
  tools: (string | LocalizedText)[];
  implementationDetails?: LocalizedText;
  phaseBreakdown?: ProjectPhaseBreakdown;
  mediaGallery: ProjectMediaItem[];
  evaluationNotes?: LocalizedText;
  evaluationMetrics: ProjectEvaluationMetric[];
  privacyOrIntegrityNotice?: LocalizedText;
  technicalChallenges?: LocalizedText[];
  lessonsHeading?: LocalizedText;
  lessonsAndFutureWork?: LocalizedText[];
  codeExcerpts: CodeExcerpt[];
  links: {
    githubUrl: string | null;
    demoUrl: string | null;
    documentationUrl: string | null;
  };
}

export interface ToolboxCategory {
  id: string;
  title: LocalizedText;
  tools: {
    name: string;
    detail: LocalizedText;
    iconKey: string;
  }[];
}

export interface EducationField {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface ContactLinksConfig {
  email: string;
  phone?: string;
  linkedinUrl: string;
  githubUrl: string;
  location: LocalizedText;
}
