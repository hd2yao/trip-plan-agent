<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AgentRail from '@/components/AgentRail.vue'
import RequirementBrief from '@/components/RequirementBrief.vue'
import { createMockPlan } from '@/services/mockTripService'
import { useTripStore } from '@/stores/trip'

const router = useRouter()
const store = useTripStore()
const submitting = ref(false)

async function startPlanning() {
  submitting.value = true
  const planId = await createMockPlan(store.requirement)
  await router.push(`/planning/${planId}`)
}
</script>

<template>
  <div class="intake-view">
    <section class="intake-hero">
      <div class="hero-copy">
        <span class="eyebrow red-eyebrow">TRIPPLAN · AGENTSCOPE</span>
        <h1>把想去的地方，<br /><em>变成走得通的行程</em></h1>
        <p>告诉我你想怎么旅行。五个专业 Agent 会分别研究灵感、路线、日程和预算，再由 Supervisor 为你收敛成一份可信计划。</p>
        <div class="trust-strip">
          <span>✓ 来源可追溯</span><span>✓ 冲突不静默</span><span>✓ 随时可接管</span>
        </div>
      </div>
      <div class="travel-poster" aria-label="成都四日旅行插画">
        <div class="poster-sun"></div>
        <div class="poster-mountain mountain-back"></div>
        <div class="poster-mountain mountain-front"></div>
        <div class="poster-note"><small>THIS AUTUMN</small><strong>成都 · 4 日</strong><span>茶馆 / 巷子 / 熊猫</span></div>
        <span class="poster-stamp">慢<br />游</span>
      </div>
    </section>

    <section class="intake-grid">
      <form class="intent-card" @submit.prevent="startPlanning">
        <div class="section-heading">
          <div><span class="eyebrow">YOUR TRIP IDEA</span><h2>这次想去哪里？</h2></div>
          <span class="step-mark">01 / 02</span>
        </div>
        <label class="intent-label" for="trip-intent">用自然语言描述旅行</label>
        <textarea id="trip-intent" v-model="store.requirement.intent" rows="6"></textarea>
        <div class="field-grid">
          <label>目的地<input v-model="store.requirement.destination" /></label>
          <label>日期<input v-model="store.requirement.dateRange" /></label>
          <label>同行人<input v-model="store.requirement.party" /></label>
          <label>总预算<input v-model="store.requirement.budget" /></label>
        </div>
        <div class="form-footer">
          <p><strong>隐私提示</strong>：这是 Mock 演示，输入只保存在当前浏览器会话。</p>
          <button class="primary-button large-button" type="submit" :disabled="submitting">
            {{ submitting ? '正在创建…' : '开始规划' }} <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
      <RequirementBrief :requirement="store.requirement" />
    </section>
    <AgentRail :agents="store.agents" compact />
  </div>
</template>
