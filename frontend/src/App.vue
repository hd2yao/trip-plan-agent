<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/intake" aria-label="TripPlan 首页">
        <span class="brand-mark" aria-hidden="true">T</span>
        <span>TripPlan</span>
        <small>五 Agent 旅行规划</small>
      </RouterLink>
      <nav class="main-nav" aria-label="主导航">
        <RouterLink to="/intake">新建旅行</RouterLink>
        <RouterLink to="/planning/chengdu-4d-v3">规划现场</RouterLink>
        <RouterLink to="/workspace/chengdu-4d-v3">行程工作台</RouterLink>
        <RouterLink to="/modules">模块总览</RouterLink>
      </nav>
      <div class="topbar-meta">
        <span class="mock-badge">Mock 演示</span>
        <span class="avatar" aria-label="当前用户">旅</span>
      </div>
    </header>
    <main id="main-content" :class="['page', `page-${String(route.name ?? 'home')}`]">
      <RouterView />
    </main>
  </div>
</template>
