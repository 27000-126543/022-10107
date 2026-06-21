import { BeautyGoal } from '@/types';

export const beautyGoals: BeautyGoal[] = [
  {
    id: 'whitening',
    title: '美白淡斑',
    description: '改善肤色暗沉、淡化色斑',
    icon: '✨',
    relatedProjects: ['皮秒激光', '光子嫩肤', '水光针', '美白导入']
  },
  {
    id: 'acne',
    title: '祛痘消炎',
    description: '改善痘痘、痘印、痘坑',
    icon: '💚',
    relatedProjects: ['红蓝光', '果酸换肤', '微针', '点阵激光']
  },
  {
    id: 'rejuvenation',
    title: '紧致抗衰',
    description: '改善松弛、皱纹、下垂',
    icon: '🌸',
    relatedProjects: ['热玛吉', '超声炮', '线雕', '玻尿酸填充']
  },
  {
    id: 'hydration',
    title: '补水保湿',
    description: '改善皮肤干燥、缺水',
    icon: '💧',
    relatedProjects: ['水光针', '无针水光', '深层补水护理']
  },
  {
    id: 'sensitive',
    title: '修复敏感',
    description: '改善泛红、敏感、红血丝',
    icon: '🛡️',
    relatedProjects: ['舒敏之星', '修复护理', '屏障修复项目']
  },
  {
    id: 'pore',
    title: '收缩毛孔',
    description: '改善毛孔粗大、油脂分泌旺盛',
    icon: '🔍',
    relatedProjects: ['点阵激光', '光子嫩肤', '微针', '果酸换肤']
  },
  {
    id: 'nose',
    title: '鼻子美化',
    description: '隆鼻、鼻头鼻翼缩小',
    icon: '👃',
    relatedProjects: ['玻尿酸隆鼻', '线雕隆鼻', '假体隆鼻', '鼻综合']
  },
  {
    id: 'eyes',
    title: '眼部美化',
    description: '双眼皮、开眼角、眼袋',
    icon: '👁️',
    relatedProjects: ['全切双眼皮', '埋线双眼皮', '开眼角', '去眼袋']
  },
  {
    id: 'face_contour',
    title: '轮廓塑形',
    description: '瘦脸、下颌线、填充',
    icon: '💎',
    relatedProjects: ['瘦脸针', '玻尿酸填充', '吸脂', '下颌缘提升']
  },
  {
    id: 'body_slim',
    title: '瘦身塑形',
    description: '局部减脂、身材曲线',
    icon: '💪',
    relatedProjects: ['抽脂手术', '冷冻溶脂', '射频溶脂', '黄金微雕']
  },
  {
    id: 'breast',
    title: '胸部美化',
    description: '隆胸、乳房提升',
    icon: '💕',
    relatedProjects: ['假体隆胸', '自体脂肪隆胸', '乳房提升']
  },
  {
    id: 'scar',
    title: '疤痕修复',
    description: '改善手术疤、痘疤等',
    icon: '🩹',
    relatedProjects: ['点阵激光', '疤痕针', '手术修复', '激光祛疤']
  }
];
