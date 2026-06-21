import { Reminder } from '@/types';

export const preConsultationReminders: Reminder[] = [
  {
    id: 'pre1',
    title: '请素颜面诊',
    content: '面诊当天请不要化妆，素颜能让医生更准确地判断您的皮肤状况和五官基础。如果已经化妆了，我们有卸妆区可以使用。',
    type: 'pre',
    important: true
  },
  {
    id: 'pre2',
    title: '携带相关资料',
    content: '如果之前做过相关医美项目、有皮肤病史或正在使用特殊护肤品，请带好相关记录或拍照保存，方便医生了解情况。',
    type: 'pre',
    important: true
  },
  {
    id: 'pre3',
    title: '提前到达',
    content: '建议提前15分钟到达，以便完成登记、建档等手续。如果迟到超过30分钟，可能需要重新排号。',
    type: 'pre',
    important: false
  },
  {
    id: 'pre4',
    title: '准备好问题清单',
    content: '可以提前把想咨询的问题记下来，避免面诊时紧张忘记。常见问题包括：治疗效果、恢复时间、费用、风险等。',
    type: 'pre',
    important: false
  },
  {
    id: 'pre5',
    title: '避开特殊时期',
    content: '女性请尽量避开月经期面诊（尤其是计划做手术类项目），孕期和哺乳期不建议做任何医美项目。',
    type: 'pre',
    important: true
  },
  {
    id: 'pre6',
    title: '可携带陪同人',
    content: '建议让家人或朋友陪同面诊，他们可以帮您记录信息、提供参考意见。陪同人也可以在小程序中查看提醒。',
    type: 'pre',
    important: false
  }
];

export const postConsultationReminders: Reminder[] = [
  {
    id: 'post1',
    title: '治疗后注意补水',
    content: '大多数医美项目后皮肤都会比较干燥，需要加强补水保湿。建议使用医用修复面膜，前3天每天一片。',
    type: 'post',
    important: true
  },
  {
    id: 'post2',
    title: '严格做好防晒',
    content: '治疗后皮肤对紫外线更敏感，容易出现色素沉着。请每天涂抹SPF30+以上的防晒霜，外出配合遮阳伞、帽子等物理防晒。',
    type: 'post',
    important: true
  },
  {
    id: 'post3',
    title: '避免刺激',
    content: '治疗后1周内避免使用磨砂膏、去角质产品、含酒精的护肤品。不要用热水洗脸，温水即可。',
    type: 'post',
    important: true
  },
  {
    id: 'post4',
    title: '注意饮食',
    content: '治疗后1周内避免辛辣刺激食物、海鲜、烟酒。建议多吃新鲜蔬果，多喝水促进代谢。',
    type: 'post',
    important: false
  },
  {
    id: 'post5',
    title: '按时复诊',
    content: '请按照医生约定的时间复诊，以便评估治疗效果和调整方案。如有任何不适，请及时联系我们。',
    type: 'post',
    important: true
  },
  {
    id: 'post6',
    title: '保持耐心',
    content: '医美项目的效果通常需要一定时间才能显现，尤其是皮肤类项目。请保持耐心，按疗程治疗效果更好。',
    type: 'post',
    important: false
  }
];

export const tabooReminders: Reminder[] = [
  {
    id: 'taboo1',
    title: '严重疾病患者',
    content: '有严重心脏病、高血压、糖尿病、凝血功能障碍、自身免疫性疾病的顾客，需提前告知医生，由医生评估是否适合治疗。',
    type: 'taboo',
    important: true
  },
  {
    id: 'taboo2',
    title: '孕期和哺乳期',
    content: '怀孕期间和哺乳期女性不建议做任何医美项目，包括激光、注射、手术等。建议断奶后3个月再考虑。',
    type: 'taboo',
    important: true
  },
  {
    id: 'taboo3',
    title: '皮肤感染期',
    content: '治疗部位有感染、活动性疱疹、痘痘脓包期的顾客，需暂缓治疗，等皮肤恢复健康后再进行。',
    type: 'taboo',
    important: true
  },
  {
    id: 'taboo4',
    title: '过敏体质',
    content: '有过敏史的顾客务必提前告知医生，尤其是对麻药、抗生素、填充材料等过敏的情况。',
    type: 'taboo',
    important: true
  },
  {
    id: 'taboo5',
    title: '近期暴晒史',
    content: '治疗前1周内有暴晒史的顾客，不建议做激光类项目，可能会加重皮肤损伤和反黑风险。',
    type: 'taboo',
    important: true
  },
  {
    id: 'taboo6',
    title: '精神心理问题',
    content: '有严重精神心理问题、对治疗效果期望值过高、无法接受恢复期的顾客，建议先进行心理评估。',
    type: 'taboo',
    important: false
  }
];

export const companionReminders: string[] = [
  '👨‍👩‍👧 感谢您陪同亲友前来面诊，您的支持对她/他很重要',
  '📝 请帮助记录医生的建议和注意事项，避免遗漏',
  '🤔 可以帮助提问和确认治疗方案，多一个人多一份参考',
  '⏰ 请留意叫号时间，及时提醒亲友',
  '🚗 如需进行有创治疗，请预留好接送时间',
  '💬 面诊后可以帮助亲友分析利弊，给予支持和建议',
  '📱 您可以在小程序中查看面诊提醒和注意事项',
  '☕ 等候期间可以到1楼咖啡吧休息'
];
