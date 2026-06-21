import { FloorInfo, QueueStatus } from '@/types';

export const floorInfos: FloorInfo[] = [
  {
    floor: 1,
    name: '接待大厅',
    description: '顾客接待、咨询登记、取号',
    departments: ['前台接待', '咨询登记处', '等候休息区', '咖啡吧'],
    routeDescription: '进门后右手边是前台，您可以在此扫码取号。左手边是休息区，可以坐下来稍作等候。'
  },
  {
    floor: 2,
    name: '皮肤美容中心',
    description: '皮肤检测、光电治疗、注射美容',
    departments: ['皮肤检测室', '激光治疗室', '注射室', '光子室', '微针室'],
    routeDescription: '从1楼乘坐右侧电梯到2楼，出电梯左转是皮肤检测室，右转是治疗区。'
  },
  {
    floor: 3,
    name: '整形外科中心',
    description: '整形咨询、术前设计、手术室',
    departments: ['整形咨询室', '术前设计室', '手术室', '术后观察室', '换药室'],
    routeDescription: '从1楼乘坐左侧电梯到3楼，出电梯正前方是咨询区，右手边是手术区。'
  },
  {
    floor: 4,
    name: '身体管理中心',
    description: '体形雕塑、产后修复、私密护理',
    departments: ['形体评估室', '溶脂治疗室', '产后修复室', '私密护理室'],
    routeDescription: '从1楼乘坐左侧电梯到4楼，出电梯左转是形体评估室，右转是治疗区。'
  },
  {
    floor: 5,
    name: 'VIP尊享区',
    description: 'VIP专属咨询、治疗、休息',
    departments: ['VIP咨询室', 'VIP治疗室', 'VIP休息室', '术后康复区'],
    routeDescription: '从1楼乘坐VIP专用电梯直达5楼，需要刷VIP卡通行。'
  }
];

export const mockQueueStatus: QueueStatus = {
  currentNumber: 'A012',
  yourNumber: 'A018',
  peopleAhead: 6,
  estimatedMinutes: 25,
  status: 'waiting'
};

export const callMessages: Record<string, string> = {
  waiting: '请您在休息区稍坐等候，我们会及时通知您',
  calling: '📢 叫号提醒：请您前往2楼咨询室3号面诊',
  serving: '正在为您服务中，请配合医生面诊'
};
