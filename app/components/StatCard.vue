<script setup lang="ts">
/** KPI card. `invert` when a drop is good news (e.g. refund rate). */
const props = withDefaults(defineProps<{
  label: string, value: string, delta?: number, period?: string, trend?: number[], invert?: boolean
}>(), { period: 'vs last period', invert: false })
const up = computed(() => (props.delta ?? 0) >= 0)
const good = computed(() => up.value !== props.invert)
const spark = computed(() => (props.trend ?? []).map((v, i) => ({ i, v })))
</script>

<template>
  <UCard :ui="{ body: 'p-5 sm:p-5' }">
    <p class="text-sm text-muted">{{ label }}</p>
    <div class="mt-2 flex items-end justify-between gap-3">
      <p class="tnum font-display text-3xl font-semibold whitespace-nowrap text-highlighted">{{ value }}</p>
      <UChart
        v-if="trend" type="area" :data="spark" index="i" :categories="[{ key: 'v', color: good ? 'success' : 'error' }]"
        curve="monotone" :grid="false" :x-axis="false" :y-axis="false" :tooltip="false" :transition="false"
        :height="40" :initial-width="96" class="mb-1 w-24 min-w-12 shrink pointer-events-none" aria-hidden="true"
      />
    </div>
    <p v-if="delta !== undefined" class="mt-3 flex items-center gap-1.5 text-xs">
      <span class="tnum inline-flex items-center gap-0.5 font-semibold" :class="good ? 'text-success' : 'text-error'">
        <UIcon :name="up ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-down-right'" class="size-3.5" />{{ up ? '+' : '' }}{{ delta }}%
      </span>
      <span class="text-muted">{{ period }}</span>
    </p>
  </UCard>
</template>
