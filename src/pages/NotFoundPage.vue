<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
    <div class="w-full max-w-xl rounded-[32px] border border-border/70 bg-card/80 p-8 text-center shadow-[0_30px_120px_rgba(15,23,42,0.12)] backdrop-blur-xl">
      <p class="text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-muted-foreground">
        404
      </p>
      <h1 class="mt-4 text-3xl font-semibold">
        {{ t('page.notFound.title') }}
      </h1>
      <p class="mt-3 text-sm leading-7 text-muted-foreground">
        {{ t('page.notFound.summary') }}
      </p>
      <RouterLink
        class="mt-6 inline-flex h-11 items-center justify-center rounded-2xl border border-border/70 bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        to="/control"
      >
        {{ t('page.notFound.back') }}
      </RouterLink>
    </div>
  </div>
</template>
