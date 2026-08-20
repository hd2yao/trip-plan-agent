<script setup lang="ts">
import type { TimelineItem } from '@/models/trip'

defineProps<{ item: TimelineItem }>()
</script>

<template>
  <aside class="map-evidence" aria-label="路线地图与证据">
    <div class="map-canvas" role="img" :aria-label="`${item.title} 的模拟路线地图`">
      <span class="river river-one"></span>
      <span class="river river-two"></span>
      <span class="road road-one"></span>
      <span class="road road-two"></span>
      <span class="route-path"></span>
      <span class="map-pin pin-a">1</span>
      <span class="map-pin pin-b">2</span>
      <span class="map-pin pin-active">●</span>
      <div class="map-label active-label">{{ item.title }}</div>
      <div class="map-controls" aria-hidden="true"><span>＋</span><span>−</span></div>
    </div>
    <section class="evidence-card">
      <div class="section-heading compact-heading">
        <div><span class="eyebrow">EVIDENCE</span><h2>为什么这样安排</h2></div>
        <span class="verified-mark">已交叉核验</span>
      </div>
      <p>{{ item.note }}</p>
      <ul>
        <li><strong>路线</strong><span>{{ item.transit }}</span></li>
        <li><strong>费用</strong><span>{{ item.cost }} · 估算区间</span></li>
        <li><strong>来源</strong><span>{{ item.evidence }}</span></li>
      </ul>
      <button class="secondary-button full-button" type="button">展开 3 条来源摘要</button>
    </section>
  </aside>
</template>
