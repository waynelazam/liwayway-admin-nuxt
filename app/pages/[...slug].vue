<script setup lang="ts">
/** Any unknown address shows the 404 page. */
definePageMeta({ layout: 'blank', public: true })
await navigateTo('/error/404', { replace: true })
</script>

<template><div /></template>
