<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import AppCard from '@/components/shared/AppCard.vue'
import { useOperationLog } from '@/composables/useOperationLog'

const { t } = useI18n()
const operationLog = useOperationLog()

const networkPoints = computed(() => [
  t('page.tools.networkPoints.proxy'),
  t('page.tools.networkPoints.api'),
  t('page.tools.networkPoints.env'),
])

const qualityPoints = computed(() => [
  t('page.tools.qualityPoints.typecheck'),
  t('page.tools.qualityPoints.build'),
  t('page.tools.qualityPoints.manual'),
])

const rulePoints = computed(() => [
  t('page.tools.rulePoints.agents'),
  t('page.tools.rulePoints.claude'),
  t('page.tools.rulePoints.rules'),
])

function createDemoLog() {
  operationLog.success(t('page.tools.logCreated'))
}

onMounted(() => {
  if (operationLog.entries.value.length === 0) {
    operationLog.info(t('page.tools.logBooted'))
  }
})
</script>

<template>
  <section class="grid gap-6">
    <header class="space-y-4">
      <p class="text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-muted-foreground">
        {{ t('page.tools.eyebrow') }}
      </p>
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div class="space-y-3">
          <h2 class="text-3xl font-semibold tracking-tight text-foreground xl:text-4xl">
            {{ t('page.tools.title') }}
          </h2>
          <p class="max-w-3xl text-sm leading-7 text-muted-foreground xl:text-base">
            {{ t('page.tools.summary') }}
          </p>
        </div>

        <button
          class="h-11 rounded-2xl border border-border/70 bg-background/70 px-4 text-sm font-semibold text-foreground transition hover:border-ring"
          @click="createDemoLog"
        >
          {{ t('page.tools.logAction') }}
        </button>
      </div>
    </header>

    <div class="grid gap-4 xl:grid-cols-3">
      <AppCard
        :eyebrow="t('page.tools.networkEyebrow')"
        :title="t('page.tools.networkTitle')"
        :description="t('page.tools.networkDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in networkPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.tools.qualityEyebrow')"
        :title="t('page.tools.qualityTitle')"
        :description="t('page.tools.qualityDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in qualityPoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-2" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>

      <AppCard
        :eyebrow="t('page.tools.ruleEyebrow')"
        :title="t('page.tools.ruleTitle')"
        :description="t('page.tools.ruleDescription')"
      >
        <ul class="space-y-3 text-sm leading-6 text-muted-foreground">
          <li v-for="item in rulePoints" :key="item" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-4" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </AppCard>
    </div>

    <AppCard :title="t('page.tools.logTitle')">
      <div v-if="operationLog.entries.value.length === 0" class="text-sm text-muted-foreground">
        {{ t('page.tools.logEmpty') }}
      </div>

      <ul v-else class="space-y-3">
        <li
          v-for="entry in operationLog.entries.value"
          :key="entry.id"
          class="flex flex-col gap-2 rounded-[22px] border border-border/70 bg-background/60 p-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div class="min-w-0">
            <p class="text-sm font-medium text-foreground">
              {{ entry.message }}
            </p>
            <p class="mt-1 text-xs text-muted-foreground">
              {{ entry.createdAt }}
            </p>
          </div>

          <span class="inline-flex w-fit rounded-full border border-border/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {{ entry.level }}
          </span>
        </li>
      </ul>
    </AppCard>
  </section>
</template>
