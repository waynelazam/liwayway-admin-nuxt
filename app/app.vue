<script setup lang="ts">
// Apply the saved accent as early as possible
useAccent()
</script>

<template>
  <UApp :toaster="{ position: 'bottom-right', duration: 5000 }">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
