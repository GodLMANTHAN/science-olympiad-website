export type ProgramId = 'elementary-2027' | 'woso-2026';
export type EventFormat = 'Station-based' | 'Written test' | 'Engineering build' | 'Practical challenge' | 'Mixed format' | 'Graphing task';
export type Category = 'Biology & Life Science' | 'Earth & Space Science' | 'Physics & Physical Science' | 'Engineering & Design' | 'Computer Science & AI' | 'Mathematics & Data' | 'Forensic Science' | 'Finance & Accounting';

export interface ScienceEvent {
  id: string;
  slug: string;
  name: string;
  programId: ProgramId;
  year: 2026 | 2027;
  category: Category;
  teamSize: string;
  duration: string;
  format: EventFormat;
  summary: string;
  topics: string[];
  pageRange: string;
  sourceDocument: string;
  sourceNote?: string;
}

export interface Program {
  id: ProgramId;
  year: number;
  title: string;
  subtitle: string;
  count: number;
  document: string;
  description: string;
}
