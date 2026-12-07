<script setup lang="ts">
useHead({ title: 'Settings | Liwayway' })
</script>

<template>
  <PagePanel id="settings" title="Settings">
    <div class="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 class="font-display text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">Settings</h1>
        <p class="mt-1 text-muted">Changes save automatically on this device.</p>
      </div>
      <UCard>
        <template #header>
          <h2 class="font-display text-lg font-semibold text-highlighted">Appearance</h2>
          <p class="text-sm text-muted">Pick a color and a mode. Every color has a dark version tuned for low glare.</p>
        </template>
        <ThemeControls layout="full" />
      </UCard>
    </div>
  </PagePanel>
</template>
