import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ProjectView from '../views/ProjectView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/project/:name',
      name: 'project',
      component: ProjectView,
      props: true
    }
  ]
})

export default router
