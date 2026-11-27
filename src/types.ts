export enum PageRoute {
  Homepage = 'homepage',
  Academic = 'academic-curriculum-innovation',
  Admissions = 'admissions-interactive-fee-calculator',
  CampusLife = 'campus-life-boarding-co-curricular',
}

export type AcademicStageIndex = 0 | 1 | 2 | 3;

export type FeeStageKey = 'eyfs' | 'primary' | 'secondary' | 'sixthform';

export type CurrencyCode = 'UGX' | 'USD';

export type GalleryCategory = 'all' | 'boarding' | 'sports' | 'arts' | 'stem';

export type ModalType =
  | { kind: 'none' }
  | { kind: 'search' }
  | { kind: 'portal' }
  | { kind: 'prospectus' }
  | { kind: 'news'; dispatchId?: string }
  | { kind: 'virtual-tour' }
  | { kind: 'careers' }
  | { kind: 'policy'; policyKey: 'privacy' | 'safeguarding' | 'enrolment' | 'whistleblowing' }
  | { kind: 'activity'; activityId: string };

export interface NavigationOptions {
  sectionId?: string;
  academicStage?: AcademicStageIndex;
  galleryFilter?: GalleryCategory;
}
