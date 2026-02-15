import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/tasks',
      name: 'tasks',
      component: () => import('../pages/tasks.page.vue')
    },
    {
      path: '/',
      redirect: '/tasks'
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/tasks'
    }
  ]
})

export default router