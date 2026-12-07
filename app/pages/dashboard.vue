<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'

useHead({ title: 'Dashboard | Liwayway' })
const UButton = resolveComponent('UButton')
const UAvatar = resolveComponent('UAvatar')
const StatusPill = resolveComponent('StatusPill')

const { user } = useSession()
const toast = useToast()

/** True while data loads; every section swaps to its skeleton. Replace the timeout with your API calls. */
const loading = ref(true)
function load() {
  loading.value = true
  setTimeout(() => { loading.value = false }, 1400)
}
onMounted(load)

const now = new Date()
const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening'
const today = now.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric' })

type Range = '7d' | '30d' | '12m'
const range = ref<Range>('12m')
const ranges = [{ label: '7d', value: '7d' }, { label: '30d', value: '30d' }, { label: '12m', value: '12m' }]
const SERIES: Record<Range, { label: string, revenue: number }[]> = {
  '7d': [['Wed', 38200], ['Thu', 41800], ['Fri', 52600], ['Sat', 67400], ['Sun', 59100], ['Mon', 36900], ['Tue', 44300]].map(([label, revenue]) => ({ label: label as string, revenue: revenue as number })),
  '30d': [['Wk 1', 248000], ['Wk 2', 281500], ['Wk 3', 266200], ['Wk 4', 312900], ['Wk 5', 171400]].map(([label, revenue]) => ({ label: label as string, revenue: revenue as number })),
  '12m': [612, 584, 701, 688, 742, 806, 779, 851, 902, 968, 1142, 1280].map((k, i) => ({ label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]!, revenue: k * 1000 })),
}
const series = computed(() => SERIES[range.value])
const total = computed(() => series.value.reduce((a, d) => a + d.revenue, 0))

type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Refunded'
interface RecentOrder { id: string, customer: string, items: number, total: number, status: OrderStatus, date: string }
const TONE = { Paid: 'success', Pending: 'warning', Shipped: 'primary', Refunded: 'error' } as const
const orders = ref<RecentOrder[]>([
  { id: '#1048', customer: 'Miguel Santos', items: 3, total: 4250, status: 'Paid', date: 'Today, 5:41 AM' },
  { id: '#1047', customer: 'Bea Lim', items: 1, total: 1890, status: 'Pending', date: 'Today, 2:12 AM' },
  { id: '#1046', customer: 'Carlo Mendoza', items: 5, total: 9760, status: 'Shipped', date: 'Yesterday' },
  { id: '#1045', customer: 'Joanna Cruz', items: 2, total: 3120, status: 'Paid', date: 'Yesterday' },
  { id: '#1044', customer: 'Paolo Villanueva', items: 1, total: 2450, status: 'Refunded', date: 'Nov 30' },
])
function ship(o: RecentOrder) {
  const prev = o.status
  o.status = 'Shipped'
  toast.add({
    title: `Order ${o.id} marked as shipped`, color: 'success', icon: 'i-lucide-truck',
    actions: [{ label: 'Undo', color: 'neutral', variant: 'outline', onClick: () => { o.status = prev } }],
  })
}

const columns: TableColumn<RecentOrder>[] = [
  { accessorKey: 'id', header: 'Order', cell: ({ row }) => h('div', [h('p', { class: 'tnum font-medium text-highlighted' }, row.original.id), h('p', { class: 'text-xs text-muted' }, row.original.date)]) },
  { accessorKey: 'customer', header: 'Customer', cell: ({ row }) => h('div', { class: 'flex items-center gap-3' }, [
    h(UAvatar, { alt: row.original.customer, size: 'sm' }),
    h('div', [h('p', { class: 'font-medium text-highlighted' }, row.original.customer), h('p', { class: 'text-xs text-muted' }, `${row.original.items} ${row.original.items === 1 ? 'item' : 'items'}`)]),
  ]) },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => h(StatusPill, { tone: TONE[row.original.status], label: row.original.status }) },
  { accessorKey: 'total', header: () => h('div', { class: 'text-right' }, 'Total'), cell: ({ row }) => h('div', { class: 'tnum text-right font-semibold text-highlighted' }, peso(row.original.total)) },
  { id: 'action', header: () => h('span', { class: 'sr-only' }, 'Actions'), cell: ({ row }) => row.original.status === 'Paid'
    ? h('div', { class: 'text-right' }, h(UButton, { label: 'Ship', icon: 'i-lucide-truck', size: 'sm', color: 'neutral', variant: 'ghost', onClick: () => ship(row.original) }))
    : null },
]

const TOP = [
  { name: 'Rattan tote bag', sold: 312, stock: 4 },
  { name: 'Abaca table runner', sold: 248, stock: 56 },
  { name: 'Capiz shell lamp', sold: 191, stock: 23 },
  { name: 'Woven placemats, set of 4', sold: 164, stock: 87 },
]
</script>

<template>
  <PagePanel id="dashboard" title="Dashboard">
    <div class="space-y-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm text-muted">{{ today }}</p>
          <h1 class="mt-1 font-display text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">{{ greeting }}, {{ user?.name.split(' ')[0] }}</h1>
        </div>
        <div class="flex flex-wrap gap-2">
          <UTooltip text="Refresh"><UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" aria-label="Refresh data" :loading="loading" @click="load" /></UTooltip>
          <UButton color="neutral" variant="outline" icon="i-lucide-download" label="Export"
            @click="toast.add({ title: 'Report exported', description: 'sales-dec-2026.csv is in your downloads.', color: 'success', icon: 'i-lucide-circle-check' })" />
          <UButton icon="i-lucide-plus" label="Add product" />
        </div>
      </div>

      <UAlert
        color="warning" variant="subtle" icon="i-lucide-triangle-alert" title="Rattan tote bag is almost sold out" close
        description="Only 4 left. It sold 312 units this month, so restock before the holiday sale on Dec 12."
        :actions="[{ label: 'Restock', color: 'warning', variant: 'outline', size: 'sm' }]"
      />

      <span v-if="loading" class="sr-only" role="status">Loading dashboard</span>

      <section aria-label="Key metrics" :aria-busy="loading" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <template v-if="loading"><Skeletons v-for="i in 4" :key="i" kind="stat" /></template>
        <template v-else>
          <StatCard label="Revenue this month" value="₱1.28M" :delta="12.1" period="vs November" :trend="[62, 58, 70, 69, 74, 81, 78, 85, 90, 97, 114, 128]" />
          <StatCard label="Orders" value="1,046" :delta="8.4" period="vs November" :trend="[40, 44, 41, 52, 49, 57, 61, 60, 66, 72]" />
          <StatCard label="New customers" value="184" :delta="-3.2" period="vs November" :trend="[22, 25, 21, 24, 20, 19, 21, 18, 19, 17]" />
          <StatCard label="Refund rate" value="1.4%" :delta="-0.6" period="vs November" invert :trend="[2.4, 2.2, 2.3, 2, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4]" />
        </template>
      </section>

      <div class="grid gap-6 xl:grid-cols-3">
        <UCard class="min-w-0 xl:col-span-2" :ui="{ header: 'flex flex-wrap items-start justify-between gap-3' }">
          <template #header>
            <div>
              <h2 class="font-display text-lg font-semibold text-highlighted">Revenue</h2>
              <p class="tnum text-sm text-muted">{{ loading ? 'Loading…' : `${peso(total)} in this period` }}</p>
            </div>
            <UTabs v-model="range" :items="ranges" :content="false" size="xs" aria-label="Date range" />
          </template>
          <Skeletons v-if="loading" kind="chart" />
          <UChart
            v-else type="bar" :data="series" index="label" :categories="[{ key: 'revenue', label: 'Revenue', color: 'primary' }]"
            :format="compactPeso" :height="256" :thickness="22" aria-label="Revenue by period"
          />
        </UCard>

        <!-- Goal: the one dusk card with the sunburst -->
        <div class="relative flex flex-col overflow-hidden rounded-xl bg-[var(--app-dusk)] p-6 text-white">
          <div class="sunburst absolute inset-0 [--sun-x:100%] [--sun-y:100%]" aria-hidden="true" />
          <div class="relative flex flex-1 flex-col">
            <p class="font-display text-lg font-semibold">December goal</p>
            <p class="text-sm text-white/65">₱1.5M target</p>
            <div v-if="loading" class="mt-6 space-y-4" aria-hidden="true">
              <USkeleton class="h-14 w-32 bg-white/10" /><USkeleton class="h-2 bg-white/10" /><USkeleton class="h-3 w-4/5 bg-white/10" />
            </div>
            <template v-else>
              <p class="tnum mt-4 font-display text-6xl font-semibold tracking-tight">85%</p>
              <UProgress :model-value="85" class="mt-5" :ui="{ base: 'bg-white/15', indicator: 'bg-white' }" aria-label="85% of December goal" />
              <p class="mt-3 text-sm text-white/70">₱220,000 to go with 29 days left. Daily average needed: ₱7,600.</p>
              <dl class="mt-auto grid grid-cols-2 gap-3 pt-6">
                <div v-for="[k, v] in [['Avg. order', '₱1,224'], ['Conversion', '3.8%']]" :key="k" class="rounded-lg bg-white/8 p-3 backdrop-blur-sm">
                  <dt class="text-xs text-white/60">{{ k }}</dt>
                  <dd class="tnum mt-1 font-display text-xl font-semibold">{{ v }}</dd>
                </div>
              </dl>
            </template>
          </div>
        </div>
      </div>

      <div class="grid gap-6 xl:grid-cols-3">
        <UCard class="min-w-0 xl:col-span-2" :ui="{ header: 'flex items-start justify-between gap-3', body: 'p-0 sm:p-0' }">
          <template #header>
            <div><h2 class="font-display text-lg font-semibold text-highlighted">Recent orders</h2><p class="text-sm text-muted">Newest first</p></div>
            <UButton to="/orders" color="neutral" variant="outline" size="sm" label="View all" />
          </template>
          <Skeletons v-if="loading" kind="list" :rows="5" inset />
          <template v-else>
            <ul class="divide-y divide-default sm:hidden">
              <li v-for="o in orders" :key="o.id" class="flex items-center gap-3 px-5 py-3.5">
                <UAvatar :alt="o.customer" size="sm" />
                <div class="min-w-0 flex-1"><p class="truncate text-sm font-medium text-highlighted">{{ o.customer }}</p><p class="tnum text-xs text-muted">{{ o.id }}, {{ o.date }}</p></div>
                <div class="grid justify-items-end gap-1"><p class="tnum text-sm font-semibold text-highlighted">{{ peso(o.total) }}</p><StatusPill :tone="TONE[o.status]" :label="o.status" /></div>
              </li>
            </ul>
            <UTable :data="orders" :columns="columns" class="hidden sm:block" :ui="{ thead: 'bg-elevated/50', th: 'first:pl-5', td: 'first:pl-5 py-3' }" />
          </template>
        </UCard>

        <UCard class="min-w-0">
          <template #header><h2 class="font-display text-lg font-semibold text-highlighted">Best sellers</h2><p class="text-sm text-muted">Units sold this month</p></template>
          <div v-if="loading" class="space-y-6" aria-hidden="true">
            <div v-for="i in 4" :key="i" class="space-y-2.5"><USkeleton class="h-3 w-3/5" /><USkeleton class="h-1.5" /><USkeleton class="h-2.5 w-1/4" /></div>
          </div>
          <ul v-else class="space-y-5">
            <li v-for="p in TOP" :key="p.name">
              <div class="flex items-baseline justify-between gap-3 text-sm"><span class="truncate">{{ p.name }}</span><span class="tnum font-semibold text-highlighted">{{ p.sold }}</span></div>
              <UProgress :model-value="(p.sold / TOP[0]!.sold) * 100" size="sm" class="mt-2" :aria-label="`${p.name} sales`" />
              <p v-if="p.stock < 10" class="mt-1.5 flex items-center gap-1 text-xs font-medium text-error"><UIcon name="i-lucide-triangle-alert" class="size-3.5" /> {{ p.stock }} left in stock</p>
              <p v-else class="mt-1.5 text-xs text-muted">{{ p.stock }} in stock</p>
            </li>
          </ul>
        </UCard>
      </div>
    </div>
  </PagePanel>
</template>
