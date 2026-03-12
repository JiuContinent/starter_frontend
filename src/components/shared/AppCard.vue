<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
}>()
</script>

<template>
  <section class="rounded-[28px] border border-border/70 bg-card/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
    <div class="flex items-start justify-between gap-4">
      <div class="space-y-2">
        <p v-if="eyebrow" class="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
          {{ eyebrow }}
        </p>
        <h3 class="text-lg font-semibold text-foreground">
          {{ title }}
        </h3>
        <p v-if="description" class="max-w-2xl text-sm leading-6 text-muted-foreground">
          {{ description }}
        </p>
      </div>

      <slot name="actions" />
    </div>

    <div class="mt-5">
      <slot />
    </div>
  </section>
</template>
