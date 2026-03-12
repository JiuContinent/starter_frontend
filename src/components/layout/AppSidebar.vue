<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'

const app = useAppStore()
const route = useRoute()
const { t } = useI18n()

const navItems = computed(() => [
  {
    to: '/control',
    label: t('nav.control'),
    hint: '01',
  },
  {
    to: '/ai',
    label: t('nav.ai'),
    hint: '02',
  },
  {
    to: '/tools',
    label: t('nav.tools'),
    hint: '03',
  },
])

function isActive(target: string): boolean {
  return route.path === target
}
</script>

<template>
  <aside
    class="shrink-0 rounded-[32px] border border-border/70 bg-sidebar/85 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-[width] duration-200"
    :class="app.sidebarCollapsed ? 'w-[5.5rem]' : 'w-[18rem]'"
  >
    <div class="flex h-full flex-col gap-6">
      <div class="flex items-center gap-3 px-1">
        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground">
          SF
        </div>
        <div v-if="!app.sidebarCollapsed" class="space-y-1">
          <p class="text-sm font-semibold text-sidebar-foreground">
            {{ t('app.title') }}
          </p>
          <p class="text-xs leading-5 text-muted-foreground">
            {{ t('sidebar.caption') }}
          </p>
        </div>
      </div>

      <nav class="space-y-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-[24px] border px-3 py-3 transition"
          :class="isActive(item.to)
            ? 'border-primary/40 bg-primary/12 text-sidebar-foreground'
            : 'border-transparent bg-background/40 text-muted-foreground hover:border-border/70 hover:text-sidebar-foreground'"
        >
          <span
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-semibold"
            :class="isActive(item.to)
              ? 'bg-primary text-primary-foreground'
              : 'bg-background/80 text-sidebar-foreground'"
          >
            {{ item.hint }}
          </span>

          <div v-if="!app.sidebarCollapsed" class="min-w-0">
            <p class="truncate text-sm font-semibold">
              {{ item.label }}
            </p>
            <p class="truncate text-xs text-muted-foreground">
              {{ item.to }}
            </p>
          </div>
        </RouterLink>
      </nav>

      <div
        v-if="!app.sidebarCollapsed"
        class="mt-auto rounded-[24px] border border-border/70 bg-background/60 p-4 text-sm leading-6 text-muted-foreground"
      >
        {{ t('sidebar.hint') }}
      </div>
    </div>
  </aside>
</template>
