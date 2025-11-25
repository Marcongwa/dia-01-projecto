export interface ProjectData {
  theme: string;
  area: string;
  institution: string;
  context: string;
  population: string;
  justification: string;
  researchType: string;
  timeline: string;
}

export interface GeneratedContent {
  markdown: string;
  references: string[];
}

export enum AppState {
  INPUT = 'INPUT',
  GENERATING = 'GENERATING',
  PREVIEW = 'PREVIEW',
  ERROR = 'ERROR'
}
