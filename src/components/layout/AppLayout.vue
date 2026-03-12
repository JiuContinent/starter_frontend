<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import { useNotificationStore, type NotificationTone } from '@/stores/notification'

const notificationStore = useNotificationStore()

function toneClass(tone: NotificationTone): string {
  switch (tone) {
    case 'success':
      return 'border-success/35 bg-success/12 text-foreground'
    case 'warning':
      return 'border-warning/35 bg-warning/12 text-foreground'
    case 'error':
      return 'border-destructive/35 bg-destructive/12 text-foreground'
    default:
      return 'border-border/70 bg-card/85 text-foreground'
  }
}

function badgeClass(tone: NotificationTone): string {
  switch (tone) {
    case 'success':
      return 'bg-success text-success-foreground'
    case 'warning':
      return 'bg-warning text-warning-foreground'
    case 'error':
      return 'bg-destructive text-destructive-foreground'
    default:
      return 'bg-primary text-primary-foreground'
  }
}
</script>

<template>
  <div class="relative min-h-screen overflow-hidden bg-background text-foreground">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute left-[-12rem] top-[-14rem] h-[30rem] w-[30rem] rounded-full bg-primary/14 blur-3xl" />
      <div class="absolute bottom-[-12rem] right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-chart-2/14 blur-3xl" />
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_32%),linear-gradient(180deg,transparent,rgba(15,23,42,0.06))]" />
    </div>

    <div class="relative flex min-h-screen gap-4 p-4">
      <AppSidebar />

      <div class="flex min-w-0 flex-1 flex-col gap-4">
        <AppHeader />

        <main class="min-h-0 flex-1 rounded-[34px] border border-border/70 bg-card/60 p-5 shadow-[0_30px_120px_rgba(15,23,42,0.12)] backdrop-blur-xl">
          <router-view />
        </main>
      </div>
    </div>

    <div class="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
      <article
        v-for="item in notificationStore.items"
        :key="item.id"
        class="pointer-events-auto rounded-[24px] border p-4 shadow-[0_20px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl"
        :class="toneClass(item.tone)"
      >
        <div class="flex items-start gap-3">
          <span
            class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-semibold"
            :class="badgeClass(item.tone)"
          >
            {{ item.tone.slice(0, 1).toUpperCase() }}
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold">
              {{ item.title }}
            </p>
            <p class="mt-1 break-all text-sm text-muted-foreground">
              {{ item.message }}
            </p>
          </div>
          <button
            class="text-sm text-muted-foreground transition hover:text-foreground"
            @click="notificationStore.remove(item.id)"
          >
            x
          </button>
        </div>
      </article>
    </div>
  </div>
</template>
