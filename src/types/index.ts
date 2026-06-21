export interface BeautyGoal {
  id: string;
  title: string;
  description: string;
  icon: string;
  relatedProjects: string[];
}

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  hint?: string;
}

export interface Question {
  id: string;
  step: number;
  title: string;
  description: string;
  type: 'single' | 'multiple' | 'text' | 'photo';
  options?: QuestionOption[];
  placeholder?: string;
  nextQuestionId?: string;
  skipCondition?: {
    optionId: string;
    targetQuestionId: string;
  };
}

export interface ProjectCategory {
  id: string;
  name: string;
  simpleName: string;
  description: string;
  relatedConcerns: string[];
  doctorJudgementRequired: string[];
  precautions: string[];
}

export interface SkinCondition {
  isSensitive: boolean;
  hasAcne: boolean;
  acneLevel?: 'mild' | 'moderate' | 'severe';
  otherConcerns: string[];
}

export interface MedicalHistory {
  recentMedications: string[];
  recentSurgeries: string[];
  allergies: string[];
  chronicDiseases: string[];
  additionalNotes: string;
}

export interface ConsultationData {
  beautyGoals: string[];
  concerns: string;
  photos: {
    front: string | null;
    sideLeft: string | null;
    sideRight: string | null;
  };
  skinCondition: SkinCondition;
  medicalHistory: MedicalHistory;
  answers: Record<string, string | string[]>;
  queueNumber?: string;
  estimatedWaitTime?: number;
}

export interface ConsultationResult {
  suggestedCategories: ProjectCategory[];
  doctorJudgementItems: string[];
  precautions: string[];
  summary: string;
}

export interface FloorInfo {
  floor: number;
  name: string;
  description: string;
  departments: string[];
  routeDescription: string;
}

export interface Reminder {
  id: string;
  title: string;
  content: string;
  type: 'pre' | 'post' | 'taboo';
  important: boolean;
}

export interface QueueStatus {
  currentNumber: string;
  yourNumber: string;
  peopleAhead: number;
  estimatedMinutes: number;
  status: 'waiting' | 'calling' | 'serving';
}
