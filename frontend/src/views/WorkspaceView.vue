<script setup lang="ts">
import BudgetPanel from '@/components/BudgetPanel.vue'
import DayTimeline from '@/components/DayTimeline.vue'
import MapEvidencePanel from '@/components/MapEvidencePanel.vue'
import { useTripStore } from '@/stores/trip'

const store = useTripStore()
</script>

<template>
  <div class="workspace-view">
    <header class="workspace-header">
      <div>
        <span class="eyebrow red-eyebrow">READY · PLAN v3</span>
        <h1>成都 4 日慢旅行</h1>
        <p>9月18日–21日 · 2 位朋友 · 预算 ¥5,000 内</p>
      </div>
      <div class="workspace-actions"><button class="secondary-button" type="button">导出预览</button><button class="primary-button" type="button">局部重规划</button></div>
    </header>

    <nav class="day-tabs" aria-label="行程日期">
      <button v-for="day in store.days" :key="day.id" :class="{ active: day.id === store.activeDayId }" type="button" @click="store.selectDay(day.id)">
        <strong>{{ day.label }}</strong><span>{{ day.date }}</span><small>{{ day.theme.split(' · ')[0] }}</small>
      </button>
    </nav>

    <div class="workspace-grid">
      <DayTimeline :day="store.activeDay" :active-item-id="store.activeItemId" @select="store.activeItemId = $event" />
      <MapEvidencePanel :item="store.activeItem" />
    </div>
    <BudgetPanel />

    <section class="replan-strip">
      <div><span class="eyebrow">VERSION CONTROL</span><h2>只改你想改的，不重算整趟旅行</h2><p>当前计划 v3 已通过硬约束校验。修改地点、预算或节奏前会先显示影响范围。</p></div>
      <div class="version-compare"><span><small>当前版本</small><strong>v3 · 已接受</strong></span><i>→</i><span><small>候选版本</small><strong>v4 · 待生成</strong></span></div>
      <button class="secondary-button" type="button">查看版本说明</button>
    </section>
  </div>
</template>
