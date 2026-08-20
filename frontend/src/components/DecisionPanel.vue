<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ resolved: boolean }>()
const emit = defineEmits<{ resolve: [] }>()
const choice = ref('short')
</script>

<template>
  <section class="decision-panel" aria-labelledby="decision-title">
    <div class="decision-icon" aria-hidden="true">!</div>
    <div class="decision-content">
      <span class="eyebrow">HUMAN-IN-THE-LOOP</span>
      <h2 id="decision-title">{{ resolved ? '决定已写入计划 v3' : '需要你的决定' }}</h2>
      <p v-if="!resolved">锦里热门时段人流较高。保留完整游览会压缩下午茶馆时间，Supervisor 不会替你静默取舍。</p>
      <p v-else>已选择“锦里短停 1 小时”，Itinerary Agent 将只重算 Day 2，其他日期保持不变。</p>
      <fieldset v-if="!resolved" class="choice-grid">
        <legend class="sr-only">选择锦里安排</legend>
        <label :class="{ selected: choice === 'short' }">
          <input v-model="choice" type="radio" value="short" />
          <strong>短停 1 小时</strong>
          <span>保留茶馆和午后留白</span>
        </label>
        <label :class="{ selected: choice === 'full' }">
          <input v-model="choice" type="radio" value="full" />
          <strong>完整游览 2.5 小时</strong>
          <span>取消玉林路咖啡时段</span>
        </label>
      </fieldset>
      <div class="decision-actions">
        <button v-if="!resolved" class="primary-button" type="button" @click="emit('resolve')">确认并继续</button>
        <button class="secondary-button" type="button">查看依据</button>
      </div>
    </div>
  </section>
</template>
