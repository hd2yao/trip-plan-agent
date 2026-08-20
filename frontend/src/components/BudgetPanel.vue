<script setup lang="ts">
const budget = [
  { label: '住宿', amount: 42, value: '¥1,680' },
  { label: '餐饮', amount: 24, value: '¥960' },
  { label: '交通', amount: 18, value: '¥720' },
  { label: '门票与体验', amount: 16, value: '¥640' },
]
</script>

<template>
  <section class="budget-panel" aria-labelledby="budget-title">
    <div>
      <span class="eyebrow">BUDGET CHECK</span>
      <h2 id="budget-title">预计 ¥3,680–4,260</h2>
      <p>预算 ¥5,000 内，预留约 ¥740 机动空间。</p>
    </div>
    <div class="budget-bars">
      <div v-for="item in budget" :key="item.label" class="budget-row">
        <span>{{ item.label }}</span><i><b :style="{ width: `${item.amount}%` }"></b></i><strong>{{ item.value }}</strong>
      </div>
    </div>
    <span class="budget-ok">✓ Budget Agent 已校验</span>
  </section>
</template>
