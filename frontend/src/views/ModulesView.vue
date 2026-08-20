<script setup lang="ts">
const modules = [
  { no: '01', title: '需求入口', desc: '自然语言 + 最少字段，形成可版本化 Requirement。', route: '/intake', tone: 'coral' },
  { no: '02', title: '五 Agent 规划现场', desc: '展示结构化阶段、角色状态和必要的人类决定。', route: '/planning/chengdu-4d-v3', tone: 'ink' },
  { no: '03', title: '分日行程', desc: '时间线承载地点、交通、停留、费用与来源。', route: '/workspace/chengdu-4d-v3', tone: 'jade' },
  { no: '04', title: '路线与证据', desc: '地图和当前时间段同步，来源与更新时间可见。', route: '/workspace/chengdu-4d-v3', tone: 'blue' },
  { no: '05', title: '预算与约束', desc: '预算显示区间，硬冲突不依赖颜色或模型猜测。', route: '/workspace/chengdu-4d-v3', tone: 'gold' },
  { no: '06', title: '局部重规划', desc: '先预览影响范围，再比较和接受新版本。', route: '/workspace/chengdu-4d-v3', tone: 'purple' },
]
</script>

<template>
  <div class="modules-view">
    <header class="modules-header"><span class="eyebrow red-eyebrow">PRODUCT MAP</span><h1>一个工作台，六个用户模块</h1><p>开发模块可以拆分，但体验始终围绕“得到一份走得通的旅行计划”收敛。</p></header>
    <div class="module-grid">
      <RouterLink v-for="module in modules" :key="module.no" :to="module.route" :class="['module-card', `tone-${module.tone}`]">
        <span>{{ module.no }}</span><div class="module-art" aria-hidden="true"><i></i><b></b></div><h2>{{ module.title }}</h2><p>{{ module.desc }}</p><strong>查看模块 →</strong>
      </RouterLink>
    </div>
    <section class="architecture-note"><div><span class="eyebrow">FRONTEND CONTRACT</span><h2>Vue 前端如何被触发</h2></div><ol><li><b>1</b><span>用户点击“开始规划”<small>POST 创建计划；本版使用 Mock Service。</small></span></li><li><b>2</b><span>订阅规划事件<small>目标版本通过 SSE 接收五 Agent 状态与 HITL。</small></span></li><li><b>3</b><span>处理决定与版本<small>普通请求提交批准、修改、暂停与取消。</small></span></li><li><b>4</b><span>进入工作台<small>结构化 TripPlan 驱动时间线、地图、预算和证据。</small></span></li></ol></section>
  </div>
</template>
