<script setup lang="ts">
import type { AgentSnapshot } from '@/models/trip'

defineProps<{ agents: AgentSnapshot[]; compact?: boolean }>()

const statusLabel = {
  waiting: '等待',
  running: '进行中',
  done: '已完成',
  'needs-decision': '需决定',
}
</script>

<template>
  <section :class="['agent-rail', { compact }]" aria-labelledby="agents-title">
    <div class="section-heading">
      <div>
        <span class="eyebrow">LIVE ORCHESTRATION</span>
        <h2 id="agents-title">五 Agent 协作状态</h2>
      </div>
      <span class="protocol-tag">A2A · v1 Mock</span>
    </div>
    <div class="agent-list">
      <article v-for="agent in agents" :key="agent.id" :class="['agent-row', `status-${agent.status}`]">
        <span class="agent-dot" aria-hidden="true"></span>
        <div class="agent-copy">
          <strong>{{ agent.name }}</strong>
          <span>{{ agent.role }}</span>
          <p v-if="!compact">{{ agent.summary }}</p>
        </div>
        <span class="status-label">{{ statusLabel[agent.status] }}</span>
      </article>
    </div>
    <p class="rail-note">Supervisor 只汇总结构化结果；专业 Agent 不直接改写最终计划。</p>
  </section>
</template>
