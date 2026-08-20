<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import AgentRail from '@/components/AgentRail.vue'
import DecisionPanel from '@/components/DecisionPanel.vue'
import RequirementBrief from '@/components/RequirementBrief.vue'
import { useTripStore } from '@/stores/trip'

const router = useRouter()
const store = useTripStore()
const progress = computed(() => (store.decisionResolved ? 92 : 68))
</script>

<template>
  <div class="planning-view">
    <header class="planning-header">
      <div>
        <span class="eyebrow red-eyebrow">PLAN RUN · chengdu-4d-v3</span>
        <h1>正在规划成都 4 日行程</h1>
        <p>五个 Agent 正在协作。你只需要处理真正影响结果的决定。</p>
      </div>
      <div class="run-actions"><button class="secondary-button" type="button">暂停</button><button class="text-button" type="button">取消</button></div>
    </header>

    <section class="progress-board" aria-labelledby="progress-title">
      <div class="progress-topline">
        <div><span class="eyebrow">SUPERVISOR NOTEBOOK</span><h2 id="progress-title">规划进度 {{ progress }}%</h2></div>
        <span>预计还需 36 秒</span>
      </div>
      <div class="progress-track" role="progressbar" aria-label="规划进度" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="progress"><i :style="{ width: `${progress}%` }"></i></div>
      <ol class="progress-steps">
        <li class="done"><b>1</b><span>理解需求<small>已生成 requirement v2</small></span></li>
        <li class="done"><b>2</b><span>查找候选<small>7 个高匹配地点</small></span></li>
        <li class="done"><b>3</b><span>计算路线<small>4 天路线已验证</small></span></li>
        <li :class="store.decisionResolved ? 'done' : 'active'"><b>4</b><span>编排行程<small>{{ store.decisionResolved ? '局部重算完成' : '等待你的决定' }}</small></span></li>
        <li :class="store.decisionResolved ? 'active' : ''"><b>5</b><span>预算与约束<small>{{ store.decisionResolved ? '正在最终校验' : '等待上一步' }}</small></span></li>
        <li><b>6</b><span>生成交付<small>待开始</small></span></li>
      </ol>
    </section>

    <div class="planning-columns">
      <AgentRail :agents="store.agents" />
      <div class="planning-main">
        <DecisionPanel :resolved="store.decisionResolved" @resolve="store.decisionResolved = true" />
        <RequirementBrief :requirement="store.requirement" />
        <button v-if="store.decisionResolved" class="primary-button finish-button" type="button" @click="router.push('/workspace/chengdu-4d-v3')">查看完整行程 <span>→</span></button>
      </div>
    </div>
  </div>
</template>
