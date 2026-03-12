import { createRouter, createWebHistory } from 'vue-router'
import { t } from '@/lib/i18nHelper'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/control',
    },
    {
      path: '/',
      component: () => import('@/components/layout/AppLayout.vue'),
      children: [
        {
          path: 'control',
          name: 'ControlOverview',
          component: () => import('@/pages/control/ControlOverviewPage.vue'),
          meta: {
            titleKey: 'nav.control',
            group: 'control',
          },
        },
        {
          path: 'ai',
          name: 'AIWorkbench',
          component: () => import('@/pages/ai/AIWorkbenchPage.vue'),
          meta: {
            titleKey: 'nav.ai',
            group: 'ai',
          },
        },
        {
          path: 'tools',
          name: 'SystemTools',
          component: () => import('@/pages/tools/SystemToolsPage.vue'),
          meta: {
            titleKey: 'nav.tools',
            group: 'tools',
          },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/pages/NotFoundPage.vue'),
      meta: {
        titleKey: 'page.notFound.title',
      },
    },
  ],
})

router.beforeEach((to) => {
  const title = to.meta.titleKey ? t(String(to.meta.titleKey)) : 'Starter Frontend'
  document.title = `${title} - ${t('app.title')}`
})

export default router
