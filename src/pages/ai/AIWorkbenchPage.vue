<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppCard from '@/components/shared/AppCard.vue'

const { t } = useI18n()

const pipelinePoints = computed(() => [
  t('page.ai.pipelinePoints.routes'),
  t('page.ai.pipelinePoints.composables'),
  t('page.ai.pipelinePoints.notifications'),
])

const componentPoints = computed(() => [
  t('page.ai.componentPoints.shared'),
  t('page.ai.componentPoints.features'),
  t('page.ai.componentPoints.theme'),
])

const expansionPoints = computed(() => [
  t('page.ai.expansionPoints.types'),
  t('page.ai.expansionPoints.api'),
  t('page.ai.expansionPoints.rules'),
])
</script>

<template>
  <section class="grid gap-6">
    <header class="space-y-4">
      <p class="text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-muted-foreground">
        {{ t('page.ai.eyebrow') }}
      </p>
      <h2 class="text-3xl font-semibold tracking-tight text-foreground xl:text-4xl">
        {{ t('page.ai.title') }}
      </h2>
      <p class="max-w-3xl text-sm leading-7 text-muted-foreground xl:text-base">
        {{ t('page.ai.summary') }}
      </p>
    </header>

    <div class="grid gap-4 xl:grid-cols-3">
      <AppCard
        :eyebrow="t('page.ai.pipelineEyebrow')"
        :title="t('page.ai.pipelineTitle')"
        :description="t('page.ai.pipelineDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in pipelinePoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.ai.componentEyebrow')"
        :title="t('page.ai.componentTitle')"
        :description="t('page.ai.componentDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in componentPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-2" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.ai.expansionEyebrow')"
        :title="t('page.ai.expansionTitle')"
        :description="t('page.ai.expansionDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in expansionPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-4" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>
    </div>
  </section>
</template>
