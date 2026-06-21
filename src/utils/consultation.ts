import { ConsultationData, ConsultationResult, ProjectCategory } from '@/types';
import { projectCategories } from '@/data/projects';
import { beautyGoals } from '@/data/beautyGoals';
import { feedbackMessages } from '@/data/questions';

const q1ToCategoryIds: Record<string, string[]> = {
  skin: ['skin_care', 'injectable'],
  antiaging: ['injectable', 'skin_care'],
  features: ['plastic_surgery', 'injectable'],
  body: ['body_shaping', 'plastic_surgery'],
  unknown: ['skin_care']
};

const q1ToGoalIds: Record<string, string[]> = {
  skin: ['whitening', 'acne', 'hydration', 'sensitive', 'pore'],
  antiaging: ['rejuvenation', 'hydration', 'face_contour'],
  features: ['nose', 'eyes', 'face_contour'],
  body: ['body_slim', 'breast'],
  unknown: []
};

export function analyzeConsultation(data: ConsultationData): ConsultationResult {
  const suggestedCategories: ProjectCategory[] = [];
  const doctorJudgementItems: string[] = [];
  const precautions: string[] = [];

  const q1Answer = data.answers['q1'] as string;
  const addedCategoryIds = new Set<string>();

  if (q1Answer && q1ToCategoryIds[q1Answer]) {
    q1ToCategoryIds[q1Answer].forEach(catId => {
      const cat = projectCategories.find(c => c.id === catId);
      if (cat && !addedCategoryIds.has(cat.id)) {
        suggestedCategories.push(cat);
        addedCategoryIds.add(cat.id);
      }
    });
  }

  const goalIds = data.beautyGoals.length > 0
    ? data.beautyGoals
    : (q1Answer ? (q1ToGoalIds[q1Answer] || []) : []);

  goalIds.forEach(goalId => {
    const goal = beautyGoals.find(g => g.id === goalId);
    if (goal) {
      projectCategories.forEach(cat => {
        const hasMatch = goal.relatedProjects.some(proj =>
          cat.name.includes(proj) ||
          cat.relatedConcerns.some(concern =>
            goal.title.includes(concern) || goal.description.includes(concern)
          )
        );
        if (hasMatch && !addedCategoryIds.has(cat.id)) {
          suggestedCategories.push(cat);
          addedCategoryIds.add(cat.id);
        }
      });
    }
  });

  if (q1Answer && feedbackMessages[q1Answer]) {
    const feedback = feedbackMessages[q1Answer];
    if (feedback.type === 'warning') {
      doctorJudgementItems.push(feedback.title);
    }
  }

  if (data.skinCondition.isSensitive) {
    doctorJudgementItems.push('敏感肌需要医生评估皮肤屏障状态，谨慎选择治疗项目');
  }

  if (data.skinCondition.hasAcne) {
    doctorJudgementItems.push('痘痘情况需要医生评估严重程度，确定是否需要先进行抗炎治疗');
  }

  if (data.medicalHistory.allergies.length > 0) {
    doctorJudgementItems.push('有过敏史，需医生确认是否对治疗药物或材料过敏');
  }

  if (data.medicalHistory.chronicDiseases.length > 0) {
    doctorJudgementItems.push('有慢性病史，需医生评估身体状况是否适合治疗');
  }

  if (data.medicalHistory.recentSurgeries.length > 0) {
    doctorJudgementItems.push('近期有手术史，需医生评估恢复情况和治疗间隔');
  }

  if (data.medicalHistory.recentMedications.length > 0) {
    doctorJudgementItems.push('正在服用药物，需医生确认是否影响治疗');
  }

  const allPrecautions = new Set<string>();
  suggestedCategories.forEach(cat => {
    cat.precautions.forEach(p => allPrecautions.add(p));
    cat.doctorJudgementRequired.forEach(d => doctorJudgementItems.push(d));
  });

  precautions.push(...allPrecautions);

  const summary = generateSummary(data, suggestedCategories);

  return {
    suggestedCategories,
    doctorJudgementItems: [...new Set(doctorJudgementItems)],
    precautions,
    summary
  };
}

function generateSummary(data: ConsultationData, categories: ProjectCategory[]): string {
  const parts: string[] = [];

  const goalLabels = data.beautyGoals
    .map(id => beautyGoals.find(g => g.id === id)?.title)
    .filter(Boolean)
    .join('、');

  if (goalLabels) {
    parts.push(`顾客主要诉求：${goalLabels}`);
  }

  if (data.concerns) {
    parts.push(`顾客自述：${data.concerns}`);
  }

  const skinFlags: string[] = [];
  if (data.skinCondition.isSensitive) skinFlags.push('敏感肌');
  if (data.skinCondition.hasAcne) skinFlags.push('有痘痘');
  if (skinFlags.length > 0) {
    parts.push(`皮肤状况：${skinFlags.join('、')}`);
  }

  if (data.medicalHistory.allergies.length > 0) {
    parts.push(`过敏史：${data.medicalHistory.allergies.join('、')}`);
  }

  if (data.medicalHistory.chronicDiseases.length > 0) {
    parts.push(`慢性病：${data.medicalHistory.chronicDiseases.join('、')}`);
  }

  if (categories.length > 0) {
    parts.push(`初步建议科室：${categories.map(c => c.simpleName).join('、')}`);
  }

  const q1Answer = data.answers['q1'] as string;
  if (q1Answer && feedbackMessages[q1Answer]) {
    parts.push(`初步建议：${feedbackMessages[q1Answer].title}`);
  }

  return parts.join(' | ');
}

export function getFirstAnswerFeedback(data: ConsultationData) {
  const q1Answer = data.answers['q1'] as string;
  if (q1Answer && feedbackMessages[q1Answer]) {
    return feedbackMessages[q1Answer];
  }
  return null;
}

export function generateQueueNumber(): string {
  const letters = ['A', 'B', 'C', 'D'];
  const letter = letters[Math.floor(Math.random() * letters.length)];
  const num = Math.floor(Math.random() * 99) + 1;
  return `${letter}${num.toString().padStart(3, '0')}`;
}
