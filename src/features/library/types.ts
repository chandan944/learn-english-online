export interface LibraryBook {
  id: string;
  title: string;
  subtitle: string;
  fileName: string;
  sizeLabel: string;
  pagesLabel: string;
  accent: string;
  accentSoft: string;
  stageLabel: string;
  status: 'mapped' | 'queued' | 'reference';
  highlights: string[];
}
