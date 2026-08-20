import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { RequirementDraft } from '@/models/trip'
import { agents, days } from '@/services/mockTripService'

export const useTripStore = defineStore('trip', () => {
  const requirement = ref<RequirementDraft>({
    destination: '成都',
    dateRange: '2026/09/18 – 2026/09/21',
    party: '2 位朋友',
    budget: '¥5,000 以内',
    intent: '想在成都玩 4 天，不赶路，喜欢老街、茶馆和本地小吃。想去看熊猫，但每天步行不要太多，最好也准备雨天方案。',
    preferences: ['慢节奏', '本地美食', '人文街巷', '低步行', '雨天友好'],
  })
  const activeDayId = ref(2)
  const activeItemId = ref('d2-2')
  const decisionResolved = ref(false)
  const acceptedVersion = ref<'v3' | 'v4'>('v3')

  const activeDay = computed(() => days.find((day) => day.id === activeDayId.value) ?? days[0]!)
  const activeItem = computed(
    () => activeDay.value.items.find((item) => item.id === activeItemId.value) ?? activeDay.value.items[0]!,
  )

  function selectDay(dayId: number) {
    const nextDay = days.find((day) => day.id === dayId)
    if (!nextDay) return
    activeDayId.value = dayId
    activeItemId.value = nextDay.items[0]?.id ?? ''
  }

  return {
    requirement,
    agents,
    days,
    activeDayId,
    activeItemId,
    activeDay,
    activeItem,
    decisionResolved,
    acceptedVersion,
    selectDay,
  }
})
