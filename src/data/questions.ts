import { Question } from '@/types';

export const questions: Question[] = [
  {
    id: 'q1',
    step: 1,
    title: '您今天最想改善什么问题？',
    description: '选择一个最困扰您的问题，我们会帮您找到合适的方向',
    type: 'single',
    options: [
      { id: 'q1a1', label: '皮肤变差', value: 'skin', hint: '暗沉、斑点、痘痘、敏感等' },
      { id: 'q1a2', label: '想变年轻', value: 'antiaging', hint: '皱纹、松弛、下垂等' },
      { id: 'q1a3', label: '五官微调', value: 'features', hint: '鼻子、眼睛、嘴唇等' },
      { id: 'q1a4', label: '身材管理', value: 'body', hint: '抽脂、填充、紧致等' },
      { id: 'q1a5', label: '还不太清楚', value: 'unknown', hint: '想让医生帮我看看' }
    ]
  },
  {
    id: 'q2',
    step: 2,
    title: '这个问题困扰您多久了？',
    description: '了解时间长短有助于我们给出更合适的建议',
    type: 'single',
    options: [
      { id: 'q2a1', label: '不到1个月', value: 'less_than_month' },
      { id: 'q2a2', label: '1-6个月', value: '1_6_months' },
      { id: 'q2a3', label: '6个月-1年', value: '6_12_months' },
      { id: 'q2a4', label: '1年以上', value: 'more_than_year' }
    ]
  },
  {
    id: 'q3',
    step: 3,
    title: '您之前尝试过什么改善方法？',
    description: '可多选，帮助我们了解您的护肤经历',
    type: 'multiple',
    options: [
      { id: 'q3a1', label: '护肤品保养', value: 'skincare' },
      { id: 'q3a2', label: '美容院护理', value: 'beauty_salon' },
      { id: 'q3a3', label: '医美项目', value: 'aesthetic' },
      { id: 'q3a4', label: '口服保健品', value: 'supplements' },
      { id: 'q3a5', label: '什么都没试过', value: 'none' }
    ]
  },
  {
    id: 'q4',
    step: 4,
    title: '用自己的话描述一下您的困扰',
    description: '不用懂专业术语，怎么想的就怎么说',
    type: 'text',
    placeholder: '比如：我脸上的斑越来越明显，看起来很显老...'
  },
  {
    id: 'q5',
    step: 5,
    title: '您对改善效果有什么期待？',
    description: '告诉我们您理想中的效果',
    type: 'single',
    options: [
      { id: 'q5a1', label: '自然改善', value: 'natural', hint: '不想让别人看出来做过项目' },
      { id: 'q5a2', label: '明显变化', value: 'obvious', hint: '希望效果能看出来' },
      { id: 'q5a3', label: '先看看再说', value: 'not_sure', hint: '听医生的建议' }
    ]
  }
];

export const feedbackMessages: Record<string, { title: string; content: string; type: 'info' | 'warning' | 'success' }> = {
  skin: {
    title: '建议先做皮肤科评估',
    content: '您的情况属于皮肤美容范畴，我们会安排皮肤科医生为您做专业的皮肤检测，了解皮肤深层状况后再制定方案。',
    type: 'info'
  },
  antiaging: {
    title: '需医生判断是否适合注射',
    content: '抗衰项目种类很多，从皮肤护理到注射填充都有可能。医生需要面诊后判断您的皮肤松弛程度，才能给出最适合的建议。',
    type: 'warning'
  },
  features: {
    title: '建议面诊整形外科医生',
    content: '五官调整属于医疗美容手术范畴，需要整形外科医生面诊评估骨骼和软组织情况，才能确定是否适合以及适合哪种方式。',
    type: 'warning'
  },
  body: {
    title: '建议先做身体评估',
    content: '身材管理项目需要结合您的身体基础条件来设计方案。建议先做全面的身体评估，了解脂肪分布和皮肤弹性情况。',
    type: 'info'
  },
  unknown: {
    title: '建议先做全面面诊',
    content: '没关系，很多人刚开始都不太清楚自己需要什么。我们会安排资深咨询师和医生为您做全面评估，帮您找到最适合的改善方向。',
    type: 'success'
  }
};
