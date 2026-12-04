export type EngagementType =
  | "Agencies"
  | "SMEs & Scaleups"
  | "Startups"
  | "Enterprise";

export type ProjectStatus = "published" | "draft";

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  accentColor: string;
  icon: string;
  sortOrder: number;
  projectCount?: number;
}

export interface ImpactMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  device: "desktop" | "mobile" | "architecture";
}

export interface PageSpeedMetrics {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcp: string;
  fcp: string;
  cls: string;
  inp: string;
  ttfb: string;
  speedIndex: string;
  screenshotUrl: string;
}

export interface PageSpeedComparison {
  testedUrl: string;
  deviceTested: "Mobile" | "Desktop";
  auditDate: string;
  before: PageSpeedMetrics;
  after: PageSpeedMetrics;
  desktopBeforeScore?: number;
  desktopAfterScore?: number;
  summaryNotes: string;
}

export type AuditRowStatus = "Fixed" | "Passed" | "Improved" | "Monitoring";
export type AuditRowPriority = "Critical" | "High" | "Medium" | "Low";

export interface TechAuditRow {
  id: string;
  category: string;
  auditItem: string;
  priority: AuditRowPriority;
  status: AuditRowStatus;
  beforeState: string;
  afterState: string;
  impact: string;
}

export interface TechAuditDocument {
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  auditorName: string;
  summary: string;
  rows: TechAuditRow[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  clientName: string;
  clientIndustry: string;
  engagementType: EngagementType;
  categoryId: number;
  categoryName?: string;
  categorySlug?: string;
  categoryAccent?: string;
  status: ProjectStatus;
  featured: boolean;
  sortOrder: number;
  liveUrl: string;
  timeline: string;
  year: string;
  teamSize: string;
  heroImage: string;
  briefDescription: string;
  problemStatement: string;
  solutionApproach: string;
  caseStudyMarkdown: string;
  deliverables: string[];
  techStack: string[];
  impactMetrics: ImpactMetric[];
  gallery: GalleryItem[];
  pagespeed: PageSpeedComparison;
  techAudit: TechAuditDocument;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectInput {
  slug?: string;
  title: string;
  tagline: string;
  clientName: string;
  clientIndustry: string;
  engagementType: EngagementType;
  categoryId: number;
  status: ProjectStatus;
  featured: boolean;
  sortOrder?: number;
  liveUrl: string;
  timeline: string;
  year: string;
  teamSize: string;
  heroImage: string;
  briefDescription: string;
  problemStatement: string;
  solutionApproach: string;
  caseStudyMarkdown: string;
  deliverables: string[];
  techStack: string[];
  impactMetrics: ImpactMetric[];
  gallery: GalleryItem[];
  pagespeed: PageSpeedComparison;
  techAudit: TechAuditDocument;
}
