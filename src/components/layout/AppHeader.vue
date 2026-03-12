<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore, type Theme } from '@/stores/app'
import { useNotificationStore } from '@/stores/notification'

const { t } = useI18n()
const app = useAppStore()
const notification = useNotificationStore()

const apiServerDraft = ref(app.apiServer)
const themeOptions: Theme[] = ['light', 'dark', 'gray', 'tech-blue']

watch(
  () => app.apiServer,
  (value) => {
    apiServerDraft.value = value
  }
)

function toggleSidebar() {
  app.sidebarCollapsed = !app.sidebarCollapsed
}

function applyApiServer() {
  const value = apiServerDraft.value.trim() || '/api'
  app.apiServer = value
  notification.push({
    tone: 'success',
    title: t('header.apiSavedTitle'),
    message: value,
  })
}
</script>

<template>
  <header class="rounded-[30px] border border-border/70 bg-card/75 px-5 py-4 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl">
    <div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div class="flex items-start gap-3">
        <button
          class="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-background/70 text-sm font-semibold text-foreground transition hover:border-ring hover:text-primary"
          :aria-label="app.sidebarCollapsed ? t('header.expandSidebar') : t('header.collapseSidebar')"
          @click="toggleSidebar"
        >
          {{ app.sidebarCollapsed ? '>>' : '<<' }}
        </button>

        <div class="space-y-1">
          <p class="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
            {{ t('sidebar.caption') }}
          </p>
          <h1 class="text-2xl font-semibold text-foreground">
            {{ t('app.title') }}
          </h1>
          <p class="max-w-2xl text-sm leading-6 text-muted-foreground">
            {{ t('app.subtitle') }}
          </p>
        </div>
      </div>

      <div class="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_auto_auto_auto]">
        <label class="flex flex-col gap-2">
          <span class="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {{ t('header.apiLabel') }}
          </span>
          <input
            v-model="apiServerDraft"
            :placeholder="t('header.apiPlaceholder')"
            class="h-11 rounded-2xl border border-border/70 bg-background/70 px-4 text-sm outline-none transition focus:border-ring"
            type="text"
          />
        </label>

        <button
          class="h-11 self-end rounded-2xl border border-border/70 bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          @click="applyApiServer"
        >
          {{ t('header.applyApi') }}
        </button>

        <label class="flex flex-col gap-2">
          <span class="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {{ t('header.themeLabel') }}
          </span>
          <select
            v-model="app.theme"
            class="h-11 rounded-2xl border border-border/70 bg-background/70 px-4 text-sm outline-none transition focus:border-ring"
          >
            <option v-for="theme in themeOptions" :key="theme" :value="theme">
              {{ t(`theme.${theme === 'tech-blue' ? 'techBlue' : theme}`) }}
            </option>
          </select>
        </label>

        <label class="flex flex-col gap-2">
          <span class="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {{ t('header.localeLabel') }}
          </span>
          <select
            v-model="app.locale"
            class="h-11 rounded-2xl border border-border/70 bg-background/70 px-4 text-sm outline-none transition focus:border-ring"
          >
            <option value="zh">
              {{ t('locale.zh') }}
            </option>
            <option value="en">
              {{ t('locale.en') }}
            </option>
          </select>
        </label>
      </div>
    </div>
  </header>
</template>
