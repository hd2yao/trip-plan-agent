<script setup lang="ts">
import type { DayPlan } from '@/models/trip'

defineProps<{ day: DayPlan; activeItemId: string }>()
const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <section class="timeline-panel" aria-labelledby="timeline-title">
    <div class="timeline-heading">
      <div>
        <span class="eyebrow">{{ day.date }} · {{ day.label }}</span>
        <h2 id="timeline-title">{{ day.theme }}</h2>
      </div>
      <span class="weather-chip">22–28°C · 阴</span>
    </div>
    <div class="timeline-list">
      <button
        v-for="item in day.items"
        :key="item.id"
        :class="['timeline-item', { active: activeItemId === item.id }]"
        type="button"
        @click="emit('select', item.id)"
      >
        <span class="time-column"><strong>{{ item.time }}</strong><small>{{ item.duration }}</small></span>
        <span class="route-line" aria-hidden="true"><i></i></span>
        <span class="place-visual" :data-tone="item.tone" aria-hidden="true"><b>{{ item.title.slice(0, 1) }}</b></span>
        <span class="place-copy">
          <span class="place-title-row"><strong>{{ item.title }}</strong><em>{{ item.cost }}</em></span>
          <small>{{ item.area }} · {{ item.transit }}</small>
          <span>{{ item.note }}</span>
          <mark>{{ item.evidence }}</mark>
        </span>
      </button>
    </div>
  </section>
</template>
