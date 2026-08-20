import { createRouter, createWebHistory } from 'vue-router'

import IntakeView from '@/views/IntakeView.vue'
import PlanningView from '@/views/PlanningView.vue'
import WorkspaceView from '@/views/WorkspaceView.vue'
import ModulesView from '@/views/ModulesView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', redirect: '/intake' },
    { path: '/intake', name: 'intake', component: IntakeView },
    { path: '/planning/:planId', name: 'planning', component: PlanningView },
    { path: '/workspace/:planId', name: 'workspace', component: WorkspaceView },
    { path: '/modules', name: 'modules', component: ModulesView },
  ],
})
