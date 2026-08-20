import type { AgentSnapshot, DayPlan, RequirementDraft } from '@/models/trip'

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

export async function createMockPlan(requirement: RequirementDraft): Promise<string> {
  await wait(260)
  sessionStorage.setItem('tripplan:requirement', JSON.stringify(requirement))
  return 'chengdu-4d-v3'
}

export const agents: AgentSnapshot[] = [
  {
    id: 'supervisor',
    name: 'Supervisor',
    role: '主管与汇总',
    status: 'running',
    summary: '正在校验四个专业结果并处理冲突',
  },
  {
    id: 'xhs',
    name: 'XHS Analysis',
    role: '灵感与证据',
    status: 'done',
    summary: '筛选 18 个候选，保留 7 个高匹配地点',
  },
  {
    id: 'route',
    name: 'Route',
    role: '路线与交通',
    status: 'done',
    summary: '已完成 4 天路线与 3 个雨天替代',
  },
  {
    id: 'itinerary',
    name: 'Itinerary',
    role: '分日行程',
    status: 'needs-decision',
    summary: 'Day 2 锦里时段与晚餐节奏需要决定',
  },
  {
    id: 'budget',
    name: 'Budget',
    role: '费用与预警',
    status: 'done',
    summary: '预计 ¥3,680–4,260，处于预算内',
  },
]

export const days: DayPlan[] = [
  {
    id: 1,
    label: 'Day 1',
    date: '9月18日',
    theme: '初见成都 · 慢慢入城',
    items: [
      { id: 'd1-1', time: '14:30', duration: '1.5h', title: '人民公园喝盖碗茶', area: '青羊区', transit: '地铁 2 号线 · 18 分钟', cost: '¥38–68', evidence: '官方地点信息 · 今日核验', note: '先放慢节奏，适合到达后的轻量安排。', tone: 'nature' },
      { id: 'd1-2', time: '17:30', duration: '2h', title: '奎星楼街边走边吃', area: '宽窄巷子片区', transit: '步行 12 分钟', cost: '¥80–130', evidence: '内容灵感 + 地图交叉验证', note: '保留排队弹性，不指定单一店铺。', tone: 'food' },
    ],
  },
  {
    id: 2,
    label: 'Day 2',
    date: '9月19日',
    theme: '城市人文 · 巷子里的烟火',
    items: [
      { id: 'd2-1', time: '09:00', duration: '2h', title: '武侯祠看三国遗迹', area: '武侯区', transit: '地铁 3 号线 · 24 分钟', cost: '¥50–80', evidence: '官方票务信息 · 2 小时前', note: '上午人流相对平稳，建议提前核验预约。', tone: 'culture' },
      { id: 'd2-2', time: '11:20', duration: '1h', title: '锦里短停，不做主游线', area: '武侯祠旁', transit: '步行 4 分钟', cost: '¥30–60', evidence: '路线结果 + 3 条内容摘要', note: '只保留午前窗口，避免挤占下午茶馆时间。', tone: 'food' },
      { id: 'd2-3', time: '14:30', duration: '2.5h', title: '玉林路散步与咖啡', area: '玉林片区', transit: '网约车 · 22 分钟', cost: '¥70–120', evidence: '地图路况估算 · 待出行前刷新', note: '可替换为室内美术馆，适应雨天。', tone: 'culture' },
    ],
  },
  {
    id: 3,
    label: 'Day 3',
    date: '9月20日',
    theme: '熊猫与自然 · 留足缓冲',
    items: [
      { id: 'd3-1', time: '07:20', duration: '4h', title: '大熊猫繁育研究基地', area: '成华区', transit: '专线巴士 · 45 分钟', cost: '¥110–160', evidence: '官方开放信息 · 今日核验', note: '尽量早到，下午不安排高强度步行。', tone: 'nature' },
      { id: 'd3-2', time: '15:30', duration: '2h', title: '望平街河畔慢逛', area: '锦江区', transit: '地铁 + 步行 · 36 分钟', cost: '¥60–100', evidence: '路线结果 · 低强度备选', note: '体力不足可直接回酒店休息。', tone: 'food' },
    ],
  },
  {
    id: 4,
    label: 'Day 4',
    date: '9月21日',
    theme: '留白收尾 · 带走成都味道',
    items: [
      { id: 'd4-1', time: '10:00', duration: '2h', title: '东郊记忆轻量参观', area: '成华区', transit: '地铁 8 号线 · 28 分钟', cost: '¥20–60', evidence: '官方地点信息 · 今日核验', note: '适合返程日前拍照和自由购物。', tone: 'culture' },
    ],
  },
]
