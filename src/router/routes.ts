import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue'), meta: { title: 'Juice WRLD API – Tracker & Song Database' } },
      { path: 'songs', component: () => import('@/pages/SongsPage.vue'), meta: { title: 'Browse Songs – Juice WRLD API' } },
      { path: 'stats', component: () => import('@/pages/StatsPage.vue'), meta: { title: 'Stats – Juice WRLD Catalog Overview' } },
      { path: 'player', component: () => import('@/pages/PlayerPage.vue'), meta: { title: 'Player – Stream Juice WRLD Songs' } },
      { path: 'about', component: () => import('@/pages/AboutPage.vue'), meta: { title: 'About – Juice WRLD API Project' } },
    ],
  },

  // Always leave this as last one
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes