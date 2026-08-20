<script setup lang="ts">
import type { RequirementDraft } from '@/models/trip'

defineProps<{ requirement: RequirementDraft }>()
</script>

<template>
  <section class="requirement-brief" aria-labelledby="brief-title">
    <div class="section-heading">
      <div>
        <span class="eyebrow">REQUIREMENT v2</span>
        <h2 id="brief-title">我已经理解这些</h2>
      </div>
      <button class="text-button" type="button">修改</button>
    </div>
    <dl class="brief-grid">
      <div><dt>目的地</dt><dd>{{ requirement.destination }}</dd></div>
      <div><dt>日期</dt><dd>{{ requirement.dateRange }}</dd></div>
      <div><dt>同行</dt><dd>{{ requirement.party }}</dd></div>
      <div><dt>预算</dt><dd>{{ requirement.budget }}</dd></div>
    </dl>
    <div class="tag-list" aria-label="旅行偏好">
      <span v-for="tag in requirement.preferences" :key="tag">{{ tag }}</span>
    </div>
  </section>
</template>
