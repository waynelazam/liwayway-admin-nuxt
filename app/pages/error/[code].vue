<script setup lang="ts">
definePageMeta({ layout: 'blank', public: true })
const route = useRoute()
const router = useRouter()
const code = computed(() => String(route.params.code ?? '404'))
useHead({ title: () => `Error ${code.value} | Liwayway` })

interface Copy { title: string, message: string, cta?: { label: string, to: string }, retry?: boolean, hint?: string, icon: string }
const COPY: Record<string, Copy> = {
  404: { icon: 'i-lucide-map-pin-off', title: 'This page doesn’t exist', message: 'The link may be old or mistyped. Check the address, or head back to the dashboard.', cta: { label: 'Go to dashboard', to: '/dashboard' } },
  403: { icon: 'i-lucide-lock', title: 'You don’t have access to this page', message: 'Your role doesn’t include this section. Ask a store owner to change your permissions.', cta: { label: 'Go to dashboard', to: '/dashboard' }, hint: 'Signed in as a Store manager' },
  500: { icon: 'i-lucide-server-crash', title: 'Something broke on our side', message: 'The server hit an error while loading this page. Your data is safe. Try again in a moment.', cta: { label: 'Go to dashboard', to: '/dashboard' }, retry: true, hint: 'Error ID: 7f3c-21ab' },
  503: { icon: 'i-lucide-wrench', title: 'Down for scheduled maintenance', message: 'We’re upgrading the admin and will be back by 3:00 AM. Your storefront stays open and keeps taking orders.', retry: true, hint: 'Started 1:00 AM, Philippine time' },
}
const shown = computed(() => (COPY[code.value] ? code.value : '404'))
const e = computed(() => COPY[shown.value]!)
</script>

<template>
  <div class="flex min-h-svh flex-col">
    <header class="px-6 py-5 sm:px-10"><NuxtLink to="/dashboard" aria-label="Liwayway home"><AppLogo /></NuxtLink></header>
    <main class="flex flex-1 items-center justify-center px-6 pb-16">
      <div class="w-full max-w-xl text-center">
        <div class="relative mx-auto mb-8 h-40 w-full max-w-md overflow-hidden rounded-3xl bg-[var(--app-dusk)]" aria-hidden="true">
          <div class="sunburst absolute inset-0 [--sun-x:50%] [--sun-y:120%]" />
          <p class="tnum relative pt-8 font-display text-7xl font-semibold tracking-tight text-white">{{ shown }}</p>
        </div>
        <p class="text-sm font-medium text-primary">Error {{ shown }}</p>
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight text-balance text-highlighted sm:text-4xl">{{ e.title }}</h1>
        <p class="mx-auto mt-4 max-w-md text-lg text-muted">{{ e.message }}</p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <UButton v-if="e.cta" :to="e.cta.to" size="xl" :label="e.cta.label" />
          <UButton v-if="e.retry" size="xl" :variant="e.cta ? 'outline' : 'solid'" :color="e.cta ? 'neutral' : 'primary'" label="Try again" @click="reloadNuxtApp()" />
          <UButton v-else size="xl" variant="outline" color="neutral" label="Go back" @click="router.back()" />
        </div>
        <p v-if="e.hint" class="tnum mt-6 text-sm text-dimmed">{{ e.hint }}</p>
      </div>
    </main>
  </div>
</template>
