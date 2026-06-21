import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { ConsultationData, SkinCondition, MedicalHistory } from '@/types';

type ConsultationAction =
  | { type: 'SET_BEAUTY_GOALS'; payload: string[] }
  | { type: 'SET_CONCERNS'; payload: string }
  | { type: 'SET_PHOTO'; payload: { type: 'front' | 'sideLeft' | 'sideRight'; url: string | null } }
  | { type: 'SET_SKIN_CONDITION'; payload: Partial<SkinCondition> }
  | { type: 'SET_MEDICAL_HISTORY'; payload: Partial<MedicalHistory> }
  | { type: 'SET_ANSWER'; payload: { questionId: string; answer: string | string[] } }
  | { type: 'SET_QUEUE_INFO'; payload: { queueNumber: string; estimatedWaitTime: number } }
  | { type: 'RESET' };

const initialData: ConsultationData = {
  beautyGoals: [],
  concerns: '',
  photos: {
    front: null,
    sideLeft: null,
    sideRight: null
  },
  skinCondition: {
    isSensitive: false,
    hasAcne: false,
    otherConcerns: []
  },
  medicalHistory: {
    recentMedications: [],
    recentSurgeries: [],
    allergies: [],
    chronicDiseases: [],
    additionalNotes: ''
  },
  answers: {}
};

function consultationReducer(state: ConsultationData, action: ConsultationAction): ConsultationData {
  switch (action.type) {
    case 'SET_BEAUTY_GOALS':
      return { ...state, beautyGoals: action.payload };
    case 'SET_CONCERNS':
      return { ...state, concerns: action.payload };
    case 'SET_PHOTO':
      return {
        ...state,
        photos: { ...state.photos, [action.payload.type]: action.payload.url }
      };
    case 'SET_SKIN_CONDITION':
      return {
        ...state,
        skinCondition: { ...state.skinCondition, ...action.payload }
      };
    case 'SET_MEDICAL_HISTORY':
      return {
        ...state,
        medicalHistory: { ...state.medicalHistory, ...action.payload }
      };
    case 'SET_ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [action.payload.questionId]: action.payload.answer }
      };
    case 'SET_QUEUE_INFO':
      return {
        ...state,
        queueNumber: action.payload.queueNumber,
        estimatedWaitTime: action.payload.estimatedWaitTime
      };
    case 'RESET':
      return initialData;
    default:
      return state;
  }
}

interface ConsultationContextType {
  state: ConsultationData;
  dispatch: React.Dispatch<ConsultationAction>;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(consultationReducer, initialData);
  return (
    <ConsultationContext.Provider value={{ state, dispatch }}>
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (context === undefined) {
    throw new Error('useConsultation must be used within a ConsultationProvider');
  }
  return context;
}
