<script setup lang="ts">
/**
 * Composed skeletons on USkeleton, matching the real layouts so nothing jumps.
 *   <Skeletons kind="stat" />  <Skeletons kind="chart" />  <Skeletons kind="list" :rows="5" inset />
 */
withDefaults(defineProps<{ kind: 'stat' | 'chart' | 'list', rows?: number, inset?: boolean }>(), { rows: 4, inset: false })
const bars = [42, 38, 50, 48, 54, 60, 57, 64, 68, 74, 86, 96]
</script>

<template>
  <UCard v-if="kind === 'stat'" :ui="{ body: 'p-5 sm:p-5 space-y-3' }" aria-hidden="true">
    <USkeleton class="h-3.5 w-2/5" />
    <div class="flex items-end justify-between gap-3"><USkeleton class="h-9 w-1/2" /><USkeleton class="h-10 w-24" /></div>
    <USkeleton class="h-3 w-1/3" />
  </UCard>
  <div v-else-if="kind === 'chart'" aria-hidden="true">
    <div class="flex h-60 items-end gap-[3%] border-b border-default pl-10">
      <USkeleton v-for="(h, i) in bars" :key="i" class="flex-1 rounded-b-none" :style="{ height: `${h}%` }" />
    </div>
    <div class="mt-2 flex gap-[3%] pl-10"><USkeleton v-for="(_, i) in bars" :key="i" class="h-2 flex-1" /></div>
  </div>
  <ul v-else class="divide-y divide-default" aria-hidden="true">
    <li v-for="r in rows" :key="r" class="flex items-center gap-3 py-3.5" :class="inset && 'px-5'">
      <USkeleton class="size-9 rounded-full" />
      <div class="flex-1 space-y-2"><USkeleton class="h-3" :class="r % 2 ? 'w-1/2' : 'w-3/5'" /><USkeleton class="h-2.5" :class="r % 2 ? 'w-1/3' : 'w-2/5'" /></div>
      <USkeleton class="h-6 w-16 rounded-full" />
    </li>
  </ul>
</template>
