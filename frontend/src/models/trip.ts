export type AgentId = 'supervisor' | 'xhs' | 'route' | 'itinerary' | 'budget'
export type AgentStatus = 'waiting' | 'running' | 'done' | 'needs-decision'

export interface AgentSnapshot {
  id: AgentId
  name: string
  role: string
  status: AgentStatus
  summary: string
}

export interface RequirementDraft {
  destination: string
  dateRange: string
  party: string
  budget: string
  intent: string
  preferences: string[]
}

export interface TimelineItem {
  id: string
  time: string
  duration: string
  title: string
  area: string
  transit: string
  cost: string
  evidence: string
  note: string
  tone: 'culture' | 'food' | 'nature'
}

export interface DayPlan {
  id: number
  label: string
  date: string
  theme: string
  items: TimelineItem[]
}

export interface BudgetItem {
  label: string
  amount: number
  tone: string
}
