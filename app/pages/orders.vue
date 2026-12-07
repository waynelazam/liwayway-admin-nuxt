<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import { useMediaQuery } from '@vueuse/core'
import type { TableColumn } from '@nuxt/ui'
import { ordersApi, type DemoMode, type Fulfillment, type Order, type OrderPage, type OrderQuery, type PaymentStatus, type SortKey } from '~/utils/orders-api'

useHead({ title: 'Orders | Liwayway' })
const UButton = resolveComponent('UButton')
const UCheckbox = resolveComponent('UCheckbox')
const UAvatar = resolveComponent('UAvatar')
const USkeleton = resolveComponent('USkeleton')
const StatusPill = resolveComponent('StatusPill')

const route = useRoute()
const toast = useToast()
const phone = useMediaQuery('(max-width: 767px)')
/** ?demo=empty or ?demo=error previews those states (links in the UI kit). Remove in your app. */
const demo = computed(() => (route.query.demo as DemoMode) || 'normal')

const PAY_TONE: Record<PaymentStatus, 'neutral' | 'warning' | 'error'> = { Paid: 'neutral', Pending: 'warning', Refunded: 'error' }
const FUL_TONE: Record<Fulfillment, 'warning' | 'primary' | 'neutral'> = { Unfulfilled: 'warning', Shipped: 'primary', Delivered: 'neutral' }
const TABS = ['All', 'Unfulfilled', 'Shipped', 'Delivered', 'Refunded'] as const
const EMPTY_TAB: Record<OrderQuery['status'], [string, string]> = {
  All: ['No orders', ''],
  Unfulfilled: ['You’re all caught up', 'Every paid order has shipped. New orders will show up here.'],
  Shipped: ['Nothing in transit', 'Orders you mark as shipped appear here until they’re delivered.'],
  Delivered: ['No delivered orders yet', 'Orders move here once the courier confirms delivery.'],
  Refunded: ['No refunds', 'Refunded orders will be listed here.'],
}

// ---- query state ----
const searchText = ref('')
const search = ref('')
const status = ref<OrderQuery['status']>('All')
const sorting = ref([{ id: 'date', desc: true }])
const page = ref(1)
const pageSize = ref(10)
const rowSelection = ref<Record<string, boolean>>({})

let timer: ReturnType<typeof setTimeout> | undefined
watch(searchText, (v) => { clearTimeout(timer); timer = setTimeout(() => { search.value = v; page.value = 1 }, 300) })
watch(sorting, () => { page.value = 1 }, { deep: true })

// ---- data ----
const data = ref<OrderPage | null>(null)
const loading = ref(true)
const error = ref(false)
const tick = ref(0)
const reload = () => { tick.value++ }
let ctrl: AbortController | undefined
watch([search, status, sorting, page, pageSize, demo, tick], () => {
  ctrl?.abort()
  ctrl = new AbortController()
  loading.value = true
  error.value = false
  const q: OrderQuery = {
    search: search.value, status: status.value, page: page.value, pageSize: pageSize.value,
    sort: (sorting.value[0]?.id ?? 'date') as SortKey, dir: sorting.value[0]?.desc === false ? 'asc' : 'desc',
  }
  ordersApi.list(q, ctrl.signal, demo.value)
    .then((d) => { data.value = d; loading.value = false })
    .catch((e) => { if (e.name !== 'AbortError') { error.value = true; loading.value = false } })
}, { immediate: true, deep: true })

const total = computed(() => data.value?.total ?? 0)
const counts = computed(() => data.value?.counts)
const noOrdersYet = computed(() => counts.value?.All === 0 && !search.value)
const selectedIds = computed(() => Object.keys(rowSelection.value).filter(k => rowSelection.value[k]).map(Number))
const tabItems = computed(() => TABS.map(t => ({ label: t, value: t, badge: { label: String(counts.value?.[t] ?? '–'), color: 'neutral' as const, variant: 'soft' as const } })))

/** Skeleton rows keep the table's shape while loading */
type Row = Order | { skeleton: true, id: number }
const rows = computed<Row[]>(() => loading.value
  ? Array.from({ length: Math.min(pageSize.value, 10) }, (_, i) => ({ skeleton: true as const, id: -i - 1 }))
  : data.value?.rows ?? [])
const isSk = (r: Row): r is { skeleton: true, id: number } => 'skeleton' in r
const sk = (cls: string) => h(USkeleton, { class: cls })

function sortHeader(label: string, right = false) {
  return ({ column }: { column: { getIsSorted: () => false | 'asc' | 'desc', toggleSorting: (desc?: boolean) => void } }) => {
    const s = column.getIsSorted()
    return h(UButton, {
      color: 'neutral', variant: 'ghost', size: 'sm', label, class: ['-mx-2.5 text-sm font-semibold text-highlighted', right && 'ms-auto flex'],
      trailingIcon: s === 'asc' ? 'i-lucide-arrow-up' : s === 'desc' ? 'i-lucide-arrow-down' : 'i-lucide-arrow-up-down',
      onClick: () => column.toggleSorting(s === 'asc'),
    })
  }
}

// Column visibility by width via meta classes: 768px+ core, 1280px+ date and Ship, 1536px+ items, channel and email
const columns: TableColumn<Row>[] = [
  {
    id: 'select',
    header: ({ table }) => h(UCheckbox, {
      'modelValue': table.getIsSomePageRowsSelected() ? 'indeterminate' : table.getIsAllPageRowsSelected(),
      'onUpdate:modelValue': (v: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!v),
      'aria-label': 'Select all on this page', 'disabled': loading.value,
    }),
    cell: ({ row }) => isSk(row.original) ? sk('size-4') : h(UCheckbox, {
      'modelValue': row.getIsSelected(), 'onUpdate:modelValue': (v: boolean | 'indeterminate') => row.toggleSelected(!!v),
      'aria-label': `Select order ${row.original.number}`,
    }),
    meta: { class: { th: 'w-10', td: 'w-10' } },
  },
  {
    id: 'number', header: sortHeader('Order'),
    cell: ({ row }) => isSk(row.original) ? sk('h-3 w-14') : h('div', [
      h('p', { class: 'tnum font-medium text-highlighted' }, row.original.number),
      h('p', { class: 'xl:hidden text-xs text-muted whitespace-nowrap' }, when(row.original.date)),
    ]),
  },
  { id: 'date', header: sortHeader('Date'), cell: ({ row }) => isSk(row.original) ? sk('h-3 w-24') : h('span', { class: 'whitespace-nowrap' }, when(row.original.date)), meta: { class: { th: 'hidden xl:table-cell', td: 'hidden xl:table-cell' } } },
  {
    id: 'customer', header: sortHeader('Customer'),
    cell: ({ row }) => isSk(row.original)
      ? h('div', { class: 'flex items-center gap-3' }, [sk('size-8 rounded-full'), sk('h-3 w-28')])
      : h('div', { class: 'flex items-center gap-3' }, [
          h(UAvatar, { alt: row.original.customer, size: 'sm' }),
          h('div', [h('p', { class: 'font-medium text-highlighted whitespace-nowrap' }, row.original.customer), h('p', { class: 'hidden 2xl:block text-xs text-muted' }, row.original.email)]),
        ]),
  },
  { id: 'channel', header: 'Channel', cell: ({ row }) => isSk(row.original) ? sk('h-3 w-20') : h('span', { class: 'whitespace-nowrap' }, row.original.channel), meta: { class: { th: 'hidden 2xl:table-cell', td: 'hidden 2xl:table-cell' } } },
  { id: 'items', header: sortHeader('Items', true), cell: ({ row }) => isSk(row.original) ? sk('h-3 w-4 ms-auto') : h('div', { class: 'tnum text-right' }, row.original.items), meta: { class: { th: 'hidden 2xl:table-cell', td: 'hidden 2xl:table-cell' } } },
  { id: 'payment', header: 'Payment', cell: ({ row }) => isSk(row.original) ? sk('h-6 w-16 rounded-full') : h(StatusPill, { tone: PAY_TONE[row.original.payment], label: row.original.payment }) },
  { id: 'fulfillment', header: 'Fulfillment', cell: ({ row }) => isSk(row.original) ? sk('h-6 w-24 rounded-full') : h(StatusPill, { tone: FUL_TONE[row.original.fulfillment], label: row.original.fulfillment }) },
  { id: 'total', header: sortHeader('Total', true), cell: ({ row }) => isSk(row.original) ? sk('h-3 w-16 ms-auto') : h('div', { class: 'tnum text-right font-semibold text-highlighted whitespace-nowrap' }, '₱' + row.original.total.toLocaleString('en-PH')) },
  {
    id: 'action', header: () => h('span', { class: 'sr-only' }, 'Actions'),
    cell: ({ row }) => !isSk(row.original) && row.original.fulfillment === 'Unfulfilled' && row.original.payment === 'Paid'
      ? h('div', { class: 'text-right' }, h(UButton, { label: 'Ship', icon: 'i-lucide-truck', size: 'sm', color: 'neutral', variant: 'ghost', onClick: () => shipIds([row.original.id]) }))
      : null,
    meta: { class: { th: 'hidden xl:table-cell', td: 'hidden xl:table-cell' } },
  },
]

async function shipIds(ids: number[]) {
  await ordersApi.markShipped(ids)
  rowSelection.value = {}
  reload()
  toast.add({ title: ids.length === 1 ? 'Order marked as shipped' : `${ids.length} orders marked as shipped`, color: 'success', icon: 'i-lucide-truck' })
}
function setTab(s: OrderQuery['status']) { status.value = s; page.value = 1; rowSelection.value = {} }
function clearFilters() { searchText.value = ''; search.value = ''; setTab('All') }
function exportCsv() { toast.add({ title: 'Export ready', description: `${selectedIds.value.length || total.value} orders saved to orders.csv.`, color: 'success', icon: 'i-lucide-circle-check' }) }
function copyLink() { navigator.clipboard?.writeText('https://liwaywaystore.ph').catch(() => {}); toast.add({ title: 'Store link copied', description: 'liwaywaystore.ph is ready to paste.', color: 'success', icon: 'i-lucide-copy-check' }) }
const exitPreview = computed(() => demo.value !== 'normal' ? [{ label: 'Exit preview', color: 'neutral' as const, variant: 'outline' as const, to: '/orders' }] : [])
</script>

<template>
  <PagePanel id="orders" title="Orders">
    <div class="space-y-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="font-display text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">Orders</h1>
          <p class="mt-1 text-muted">
            <template v-if="error">Couldn’t load orders</template>
            <template v-else-if="noOrdersYet">Your first order will show up here</template>
            <template v-else-if="counts"><span class="tnum">{{ counts.Unfulfilled }}</span> waiting to ship</template>
            <USkeleton v-else class="inline-block h-4 w-36 align-middle" />
          </p>
        </div>
        <div class="flex gap-2">
          <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" label="Refresh" :loading="loading" @click="reload" />
          <UButton color="neutral" variant="outline" icon="i-lucide-download" label="Export" @click="exportCsv" />
        </div>
      </div>

      <UCard class="min-w-0" :ui="{ body: 'p-0 sm:p-0' }">
        <template v-if="!noOrdersYet && !error">
          <div class="overflow-x-auto border-b border-default p-3">
            <UTabs :model-value="status" :items="tabItems" :content="false" size="sm" aria-label="Order status" class="w-max" @update:model-value="setTab($event as OrderQuery['status'])" />
          </div>
          <div v-if="selectedIds.length" class="flex flex-wrap items-center gap-2 bg-primary/10 px-4 py-2.5">
            <span class="tnum me-auto text-sm font-medium text-highlighted">{{ selectedIds.length }} selected</span>
            <UButton size="sm" icon="i-lucide-truck" label="Mark shipped" @click="shipIds(selectedIds)" />
            <UButton size="sm" color="neutral" variant="ghost" label="Export" @click="exportCsv" />
            <UButton size="sm" color="neutral" variant="ghost" label="Clear" @click="rowSelection = {}" />
          </div>
          <div v-else class="px-4 py-3">
            <UInput v-model="searchText" type="search" icon="i-lucide-search" placeholder="Order number, name or email" aria-label="Search orders" class="w-full max-w-sm" />
          </div>
        </template>

        <UEmpty v-if="error" icon="i-lucide-wifi-off" title="Orders didn’t load" description="The server didn’t respond. Your orders are safe. Check your connection, then try again."
          :actions="[{ label: 'Try again', icon: 'i-lucide-refresh-cw', onClick: reload }, ...exitPreview]" class="py-16" :ui="{ avatar: 'bg-error/10 text-error' }" />
        <UEmpty v-else-if="!loading && noOrdersYet" icon="i-lucide-shopping-bag" title="No orders yet" description="When customers buy from your store, their orders show up here. Share your store link to get the first one."
          :actions="[{ label: 'Copy store link', icon: 'i-lucide-copy', onClick: copyLink }, ...exitPreview]" class="py-16" />
        <UEmpty v-else-if="!loading && total === 0 && search" icon="i-lucide-search-x" :title="`No orders match “${search}”`" description="Check the spelling, or search by order number like 1042."
          :actions="[{ label: 'Clear search', color: 'neutral', variant: 'outline', onClick: clearFilters }]" class="border-t border-default py-16" />
        <UEmpty v-else-if="!loading && total === 0" icon="i-lucide-circle-check" :title="EMPTY_TAB[status][0]" :description="EMPTY_TAB[status][1]"
          :actions="[{ label: 'Show all orders', color: 'neutral', variant: 'outline', onClick: () => setTab('All') }]" class="border-t border-default py-16" />

        <div v-else :aria-busy="loading">
          <span v-if="loading" class="sr-only" role="status">Loading orders</span>

          <!-- Phones: one card per order -->
          <template v-if="phone">
            <Skeletons v-if="loading" kind="list" :rows="6" inset />
            <ul v-else class="divide-y divide-default">
              <li v-for="o in data?.rows" :key="o.id" class="flex gap-3 px-4 py-4" :class="rowSelection[String(o.id)] && 'bg-primary/8'">
                <UCheckbox :model-value="!!rowSelection[String(o.id)]" :aria-label="`Select order ${o.number}`" class="mt-1"
                  @update:model-value="rowSelection = { ...rowSelection, [String(o.id)]: !!$event }" />
                <div class="min-w-0 flex-1">
                  <div class="flex justify-between gap-3"><span class="tnum font-semibold text-highlighted">{{ o.number }}</span><span class="tnum font-semibold text-highlighted">₱{{ o.total.toLocaleString('en-PH') }}</span></div>
                  <p class="mt-0.5 truncate text-sm">{{ o.customer }}</p>
                  <p class="text-xs text-muted">{{ when(o.date) }}, {{ o.items }} {{ o.items === 1 ? 'item' : 'items' }}</p>
                  <div class="mt-2.5 flex flex-wrap gap-1.5"><StatusPill :tone="PAY_TONE[o.payment]" :label="o.payment" /><StatusPill :tone="FUL_TONE[o.fulfillment]" :label="o.fulfillment" /></div>
                </div>
              </li>
            </ul>
          </template>

          <!-- Tablets & desktops: UTable in server mode -->
          <UTable
            v-else v-model:sorting="sorting" v-model:row-selection="rowSelection" :data="rows" :columns="columns"
            :get-row-id="(r: Row) => String(r.id)" :sorting-options="{ manualSorting: true }" :loading="loading && !!data"
            sticky :ui="{ thead: 'bg-elevated/60', th: 'first:ps-4 py-2', td: 'first:ps-4 py-3', tr: 'data-[selected=true]:bg-primary/8' }"
          />

          <div v-if="data" class="flex flex-wrap items-center justify-between gap-3 border-t border-default px-4 py-3 text-sm">
            <div class="flex items-center gap-3 text-muted">
              <span class="tnum">Showing {{ (page - 1) * pageSize + 1 }}–{{ Math.min(total, page * pageSize) }} of {{ total }}</span>
              <div class="hidden items-center gap-2 sm:flex">
                <span>Rows</span>
                <USelect :model-value="pageSize" :items="[10, 25, 50]" size="sm" class="w-20" aria-label="Rows per page" @update:model-value="pageSize = Number($event); page = 1" />
              </div>
            </div>
            <UPagination v-model:page="page" :total="total" :items-per-page="pageSize" :sibling-count="phone ? 0 : 1" size="sm" :show-edges="!phone" />
          </div>
        </div>
      </UCard>
    </div>
  </PagePanel>
</template>
