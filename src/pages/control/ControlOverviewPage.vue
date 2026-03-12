<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppCard from '@/components/shared/AppCard.vue'

const { t } = useI18n()

const metrics = computed(() => [
  {
    value: '07+',
    label: t('page.control.metrics.layers'),
  },
  {
    value: '03',
    label: t('page.control.metrics.routes'),
  },
  {
    value: '04',
    label: t('page.control.metrics.themes'),
  },
])

const shellPoints = computed(() => [
  t('page.control.shellPoints.structure'),
  t('page.control.shellPoints.routing'),
  t('page.control.shellPoints.state'),
])

const dataPoints = computed(() => [
  t('page.control.dataPoints.api'),
  t('page.control.dataPoints.composable'),
  t('page.control.dataPoints.error'),
])

const rulePoints = computed(() => [
  t('page.control.rulePoints.agents'),
  t('page.control.rulePoints.review'),
  t('page.control.rulePoints.handoff'),
])
</script>

<template>
  <section class="grid gap-6">
    <header class="grid gap-4 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div class="space-y-4">
        <p class="text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-muted-foreground">
          {{ t('page.control.eyebrow') }}
        </p>
        <div class="space-y-3">
          <h2 class="text-3xl font-semibold tracking-tight text-foreground xl:text-4xl">
            {{ t('page.control.title') }}
          </h2>
          <p class="max-w-3xl text-sm leading-7 text-muted-foreground xl:text-base">
            {{ t('page.control.summary') }}
          </p>
        </div>
      </div>

      <div class="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
        <article
          v-for="metric in metrics"
          :key="metric.label"
          class="rounded-[24px] border border-border/70 bg-background/70 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
        >
          <p class="text-3xl font-semibold text-foreground">
            {{ metric.value }}
          </p>
          <p class="mt-2 text-sm text-muted-foreground">
            {{ metric.label }}
          </p>
        </article>
      </div>
    </header>

    <div class="grid gap-4 xl:grid-cols-3">
      <AppCard
        :eyebrow="t('page.control.shellEyebrow')"
        :title="t('page.control.shellTitle')"
        :description="t('page.control.shellDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in shellPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.control.dataEyebrow')"
        :title="t('page.control.dataTitle')"
        :description="t('page.control.dataDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in dataPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-2" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.control.ruleEyebrow')"
        :title="t('page.control.ruleTitle')"
        :description="t('page.control.ruleDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in rulePoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-4" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>
    </div>
  </section>
</template>
