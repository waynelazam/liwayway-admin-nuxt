<script setup lang="ts">
/** Whole-page empty state for sections you haven't built yet (UEmpty). */
const props = defineProps<{ section: 'products' | 'customers' | 'reports' }>()
const toast = useToast()
const PAGES = {
  products: { title: 'Products', icon: 'i-lucide-package', empty: 'No products yet', message: 'Add your first product with a photo, price and stock count. It goes live on your store right away.', cta: 'Add product', secondary: 'Import from CSV' },
  customers: { title: 'Customers', icon: 'i-lucide-users', empty: 'No customers yet', message: 'People appear here after their first order or when they create an account on your store.', cta: 'Add customer', secondary: 'Import contacts' },
  reports: { title: 'Reports', icon: 'i-lucide-chart-column', empty: 'Not enough data for reports', message: 'Reports start after 7 days of sales. Come back on Dec 9 for your first weekly summary.', cta: 'See dashboard', to: '/dashboard' },
} as const
const p = computed(() => PAGES[props.section])
const act = (label: string) => toast.add({ title: `${label} isn’t wired up yet`, description: 'Connect this button to your form or API.', icon: 'i-lucide-info' })
const actions = computed(() => {
  const v = p.value
  const list: { label: string, to?: string, color?: 'neutral', variant?: 'outline', onClick?: () => void }[] = []
  if ('to' in v) list.push({ label: v.cta, to: v.to })
  else list.push({ label: v.cta, onClick: () => act(v.cta) })
  if ('secondary' in v) list.push({ label: v.secondary, color: 'neutral', variant: 'outline', onClick: () => act(v.secondary) })
  return list
})
</script>

<template>
  <PagePanel :id="section" :title="p.title">
    <h1 class="mb-6 font-display text-3xl font-semibold tracking-tight text-highlighted">{{ p.title }}</h1>
    <UCard>
      <UEmpty :icon="p.icon" :title="p.empty" :description="p.message" :actions="actions" size="lg" class="py-16" />
    </UCard>
  </PagePanel>
</template>
