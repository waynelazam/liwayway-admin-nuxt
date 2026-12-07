<script setup lang="ts">
/** Status with a dot and text. Built on UBadge (soft). tone: neutral | primary | success | warning | error */
withDefaults(defineProps<{ tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'error', label: string }>(), { tone: 'neutral' })
</script>

<template>
  <UBadge :color="tone" variant="soft" class="gap-1.5 whitespace-nowrap rounded-full px-2.5 font-medium">
    <span class="size-1.5 rounded-full bg-current" />{{ label }}
  </UBadge>
</template>
