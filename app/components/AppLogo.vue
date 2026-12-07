<script setup lang="ts">
/** Brand mark: a sun with rays. "liwayway" is Filipino for dawn. */
withDefaults(defineProps<{ size?: number, text?: boolean }>(), { size: 30, text: true })
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg :width="size" :height="size" viewBox="0 0 32 32" aria-hidden="true" class="shrink-0">
      <rect width="32" height="32" rx="10" class="fill-primary" />
      <g class="stroke-white" stroke-width="2.2" stroke-linecap="round">
        <path v-for="a in [0, 45, 90, 135, 180, 225, 270, 315]" :key="a" d="M16 5.5v3" :transform="`rotate(${a} 16 16)`" />
      </g>
      <circle cx="16" cy="16" r="4.6" class="fill-white" />
    </svg>
    <span v-if="text" class="font-display text-lg font-semibold tracking-tight text-highlighted">Liwayway</span>
  </span>
</template>
