<script setup lang="ts">
useHead({ title: 'UI kit | Liwayway' })
const toast = useToast()
const real = ref(false)
const confirmOpen = ref(false)
const form = reactive({ name: 'Abaca table runner', price: 1450, sku: 'ABC-12', category: 'Home & living', desc: 'Hand-woven in Bicol from natural abaca fiber.', visibility: 'published', track: true, home: true })

const sections = [
  ['typography', 'Typography'], ['color', 'Color'], ['buttons', 'Buttons'], ['badges', 'Badges & avatars'], ['cards', 'Cards'],
  ['notifications', 'Notifications'], ['dialogs', 'Dialogs'], ['forms', 'Form fields'], ['progress', 'Progress'],
  ['skeletons', 'Loading skeletons'], ['tables', 'Tables'], ['empty', 'Empty states'], ['errors', 'Error pages'],
] as const
function jump(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

const type = [
  { name: 'Display', cls: 'font-display text-5xl font-semibold tracking-tight', spec: 'Sora 600, 48', sample: 'Run your store' },
  { name: 'Heading 1', cls: 'font-display text-4xl font-semibold tracking-tight', spec: 'Sora 600, 36', sample: 'Good morning, Wayne' },
  { name: 'Heading 2', cls: 'font-display text-2xl font-semibold', spec: 'Sora 600, 24', sample: 'Recent orders' },
  { name: 'Card title', cls: 'font-display text-lg font-semibold', spec: 'Sora 600, 18', sample: 'Best sellers' },
  { name: 'Body', cls: 'text-base', spec: 'Figtree 400, 16', sample: 'Orders placed before 2 PM ship the same day.' },
  { name: 'Small', cls: 'text-sm', spec: 'Figtree 400, 14', sample: 'Used for table cells, labels and secondary text.' },
  { name: 'Caption', cls: 'text-xs text-muted', spec: 'Figtree 400, 12', sample: 'Timestamps and helper captions' },
]
const tokens = [
  ['--ui-bg', '--ui-text-highlighted', 'bg'], ['--ui-bg-elevated', '--ui-text-highlighted', 'bg-elevated'], ['--ui-bg-muted', '--ui-text', 'bg-muted'],
  ['--ui-primary', '--ui-bg', 'primary'], ['--ui-color-primary-100', '--ui-color-primary-800', 'primary-100'], ['--ui-bg-inverted', '--ui-bg', 'bg-inverted'],
  ['--ui-success', '--ui-bg', 'success'], ['--ui-warning', '--ui-bg', 'warning'], ['--ui-error', '--ui-bg', 'error'], ['--app-dusk', '#fff', 'dusk (brand)'],
]
function fire(color: 'success' | 'info' | 'warning' | 'error') {
  const copy = {
    success: ['Product saved', 'Abaca table runner is now live in your store.', 'i-lucide-circle-check'],
    info: ['New version available', 'Reload to get the latest dashboard.', 'i-lucide-info'],
    warning: ['Payout delayed', 'Your bank is closed for the holiday. Expect it on Dec 26.', 'i-lucide-triangle-alert'],
    error: ['Payment failed', 'Card ending 4412 was declined. Update it in Billing.', 'i-lucide-circle-x'],
  }[color]
  toast.add({ title: copy[0], description: copy[1], icon: copy[2], color })
}
const errors = [['404', 'Page not found', 'Bad or old link'], ['403', 'No access', 'Role lacks permission'], ['500', 'Server error', 'Something broke on the server'], ['503', 'Maintenance', 'Planned downtime']]
</script>

<template>
  <PagePanel id="ui-kit" title="UI kit">
    <div class="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="UI kit sections" class="hidden lg:block">
        <ul class="sticky top-0 space-y-0.5 text-sm">
          <li v-for="[id, label] in sections" :key="id">
            <a :href="`#${id}`" class="block rounded-md px-3 py-1.5 text-muted hover:bg-elevated hover:text-highlighted" @click.prevent="jump(id)">{{ label }}</a>
          </li>
        </ul>
      </nav>

      <div class="min-w-0 space-y-14">
        <header>
          <h1 class="font-display text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">UI kit</h1>
          <p class="mt-2 max-w-[70ch] text-muted">Every building block in this template. Nuxt UI components are used wherever one fits; the app pieces (stat cards, status pills, theme picker, skeleton layouts) live in <code class="rounded bg-elevated px-1.5 py-0.5 text-[13px]">app/components</code>.</p>
        </header>

        <section id="typography" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Typography</h2><p class="mt-1 text-muted">Sora for headings and figures, Figtree for everything you read and click.</p></div>
          <div class="grid gap-4 md:grid-cols-2">
            <UCard><p class="font-display text-8xl leading-none font-semibold text-highlighted">Aa</p><p class="mt-4 font-medium text-highlighted">Sora</p><p class="text-sm text-muted">Display, headings, KPI numbers. Weights 500–700.</p></UCard>
            <UCard><p class="text-8xl leading-none font-medium text-highlighted">Aa</p><p class="mt-4 font-medium text-highlighted">Figtree</p><p class="text-sm text-muted">Body, labels, tables, buttons. Weights 400–600.</p></UCard>
          </div>
          <UCard :ui="{ body: 'p-0 sm:p-0' }">
            <ul class="divide-y divide-default">
              <li v-for="t in type" :key="t.name" class="grid gap-1 px-6 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <div class="text-xs text-muted"><p class="font-medium text-highlighted">{{ t.name }}</p>{{ t.spec }}</div>
                <p class="truncate text-highlighted" :class="t.cls">{{ t.sample }}</p>
              </li>
            </ul>
          </UCard>
        </section>

        <section id="color" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Color</h2><p class="mt-1 text-muted">Live Nuxt UI tokens for the current theme. Switch themes from the palette button in the navbar.</p></div>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <div v-for="[bg, fg, name] in tokens" :key="name" class="flex min-h-20 flex-col justify-end rounded-lg border border-default p-3 text-xs"
              :style="{ background: `var(${bg})`, color: fg!.startsWith('--') ? `var(${fg})` : fg }">
              <span class="font-semibold">{{ name }}</span><span class="opacity-80">{{ bg }}</span>
            </div>
          </div>
          <div class="relative h-24 overflow-hidden rounded-xl bg-[var(--app-dusk)]"><div class="sunburst absolute inset-0 [--sun-x:50%] [--sun-y:130%]" /></div>
          <p class="text-sm text-muted">The sunburst (<code class="rounded bg-elevated px-1 text-[13px]">.sunburst</code> on the dusk color) is the template’s signature. Use it once per screen.</p>
        </section>

        <section id="buttons" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Buttons</h2><p class="mt-1 text-muted">UButton variants, colors and sizes. The label says what happens.</p></div>
          <UCard :ui="{ body: 'space-y-5' }">
            <div class="flex flex-wrap gap-3">
              <UButton label="Save changes" /><UButton variant="soft" label="Save draft" /><UButton variant="subtle" label="Duplicate" />
              <UButton color="neutral" variant="outline" label="Cancel" /><UButton color="neutral" variant="ghost" label="Preview" />
              <UButton variant="link" label="Learn more" /><UButton color="error" label="Delete product" /><UButton loading label="Publishing" />
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <UButton size="xs" icon="i-lucide-plus" label="XS" /><UButton size="sm" icon="i-lucide-plus" label="Small" />
              <UButton icon="i-lucide-plus" label="Medium" /><UButton size="lg" icon="i-lucide-plus" label="Large" /><UButton size="xl" icon="i-lucide-plus" label="XL" />
              <UTooltip text="More options"><UButton color="neutral" variant="outline" icon="i-lucide-ellipsis" aria-label="More options" /></UTooltip>
            </div>
            <UFieldGroup>
              <UButton color="neutral" variant="outline" label="Week" /><UButton color="neutral" variant="subtle" label="Month" /><UButton color="neutral" variant="outline" label="Year" />
            </UFieldGroup>
          </UCard>
        </section>

        <section id="badges" class="scroll-mt-6 space-y-4">
          <h2 class="font-display text-2xl font-semibold text-highlighted">Badges & avatars</h2>
          <UCard :ui="{ body: 'space-y-5' }">
            <div><p class="mb-2 text-sm text-muted">Status pills (always with text)</p>
              <div class="flex flex-wrap gap-2"><StatusPill label="Draft" /><StatusPill tone="primary" label="Shipped" /><StatusPill tone="success" label="Paid" /><StatusPill tone="warning" label="Pending" /><StatusPill tone="error" label="Refunded" /></div></div>
            <div><p class="mb-2 text-sm text-muted">UBadge</p>
              <div class="flex flex-wrap gap-2"><UBadge label="New" /><UBadge variant="soft" label="Bestseller" /><UBadge variant="outline" color="neutral" label="Handmade" /><UBadge color="error" variant="subtle" label="Out of stock" /></div></div>
            <div><p class="mb-2 text-sm text-muted">UAvatar, UAvatarGroup, UChip</p>
              <div class="flex flex-wrap items-center gap-4">
                <UAvatar alt="Wayne Lazam" size="2xl" /><UAvatar alt="Miguel Santos" size="lg" /><UAvatar alt="Bea Lim" />
                <UAvatarGroup :max="4" size="sm"><UAvatar v-for="n in ['Carlo Mendoza', 'Joanna Cruz', 'Paolo Villanueva', 'Rina Tan', 'Luis Lim', 'Bea Lim']" :key="n" :alt="n" /></UAvatarGroup>
                <UChip color="success" position="bottom-right" inset><UAvatar alt="Kristine Tan" /></UChip>
                <UChip text="3" color="error" size="3xl" inset><UButton color="neutral" variant="ghost" icon="i-lucide-bell" aria-label="3 notifications" /></UChip>
              </div></div>
          </UCard>
        </section>

        <section id="cards" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Cards</h2><p class="mt-1 text-muted">UCard variants, plus the dusk card. Use the dusk card once per page at most.</p></div>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <UCard v-for="v in (['outline', 'subtle', 'soft'] as const)" :key="v" :variant="v">
              <template #header><p class="font-display font-semibold capitalize text-highlighted">{{ v }}</p><p class="text-sm text-muted">variant="{{ v }}"</p></template>
              <p class="text-sm text-muted">Header, padded body, and an optional footer.</p>
              <template #footer><UButton variant="link" class="px-0" label="Footer link" /></template>
            </UCard>
            <div class="relative overflow-hidden rounded-xl bg-[var(--app-dusk)] p-5 text-white">
              <div class="sunburst absolute inset-0 [--sun-x:100%] [--sun-y:100%]" />
              <div class="relative"><p class="font-display font-semibold">Dusk</p><p class="text-sm text-white/65">One highlight per page</p>
                <p class="mt-3 text-sm text-white/80">For a goal, a plan upgrade, or the number someone should act on.</p>
                <UButton color="neutral" class="mt-4 bg-white text-stone-900 hover:bg-white/90" label="Upgrade plan" /></div>
            </div>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <StatCard label="Stat card" value="₱1.28M" :delta="12.1" period="vs November" :trend="[3, 4, 3.5, 5, 4.8, 6, 7]" />
            <StatCard label="Inverted stat card" value="1.4%" :delta="-0.6" period="lower is better" invert :trend="[5, 4.5, 4.8, 3.9, 3.2, 2.8, 2.1]" />
          </div>
        </section>

        <section id="notifications" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Notifications</h2><p class="mt-1 text-muted">UAlert for things on this page, toasts for the result of an action, and the bell feed for what happened while you were away.</p></div>
          <h3 class="pt-2 font-semibold text-highlighted">Inline alerts (UAlert)</h3>
          <div class="space-y-3">
            <UAlert color="info" variant="subtle" icon="i-lucide-info" title="Holiday shipping cut-off is Dec 20" description="Orders after that date ship on Dec 27." />
            <UAlert color="success" variant="subtle" icon="i-lucide-circle-check" title="Store is live" description="Customers can now find you at liwaywaystore.ph." close />
            <UAlert color="warning" variant="subtle" icon="i-lucide-triangle-alert" title="Payment method expires this month" description="Update your card before Dec 31 so payouts keep going through." close :actions="[{ label: 'Update card', color: 'warning', variant: 'outline', size: 'sm' }]" />
            <UAlert color="error" variant="subtle" icon="i-lucide-circle-x" title="3 orders couldn’t be charged" description="The customers’ cards were declined. We emailed them a payment link." />
            <UAlert color="neutral" variant="outline" icon="i-lucide-lightbulb" title="Neutral" description="For tips and context that need no action." />
          </div>
          <h3 class="pt-4 font-semibold text-highlighted">Toasts (useToast)</h3>
          <p class="text-sm text-muted">They stack bottom right and close after 5 seconds.</p>
          <div class="flex flex-wrap gap-2">
            <UButton color="neutral" variant="outline" icon="i-lucide-circle-check" label="Success" @click="fire('success')" />
            <UButton color="neutral" variant="outline" icon="i-lucide-info" label="Info" @click="fire('info')" />
            <UButton color="neutral" variant="outline" icon="i-lucide-triangle-alert" label="Warning" @click="fire('warning')" />
            <UButton color="neutral" variant="outline" icon="i-lucide-circle-x" label="Error" @click="fire('error')" />
            <UButton color="neutral" variant="outline" label="With undo" @click="toast.add({ title: '2 orders archived', icon: 'i-lucide-archive', actions: [{ label: 'Undo', color: 'neutral', variant: 'outline', onClick: () => { toast.add({ title: '2 orders restored', color: 'success' }) } }] })" />
          </div>
          <h3 class="pt-4 font-semibold text-highlighted">Feed items</h3>
          <p class="text-sm text-muted">Rows used in the bell. UPopover on desktop, UDrawer on phones.</p>
          <UCard class="max-w-md" :ui="{ body: 'p-0 sm:p-0' }">
            <ul class="divide-y divide-default">
              <li v-for="n in [{ t: 'New order #1048', b: 'Miguel Santos ordered 3 items for ₱4,250', w: '2 min ago', r: false, i: 'i-lucide-shopping-bag' }, { t: 'Payout sent', b: '₱182,400 was sent to your bank', w: 'Yesterday', r: true, i: 'i-lucide-wallet' }]" :key="n.t" class="flex gap-3 px-4 py-3">
                <span class="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full" :class="n.r ? 'bg-elevated text-muted' : 'bg-primary/10 text-primary'"><UIcon :name="n.i" class="size-4" /></span>
                <span class="min-w-0 flex-1"><span class="block text-sm text-highlighted" :class="!n.r && 'font-semibold'">{{ n.t }}</span><span class="block text-sm text-muted">{{ n.b }}</span><span class="mt-1 block text-xs text-dimmed">{{ n.w }}</span></span>
                <span v-if="!n.r" class="mt-2 size-2 rounded-full bg-primary" />
              </li>
            </ul>
          </UCard>
        </section>

        <section id="dialogs" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Dialogs</h2><p class="mt-1 text-muted">UModal for decisions that need a clear yes or no. Buttons name the outcome, not “OK”.</p></div>
          <UModal v-model:open="confirmOpen" title="Delete “Capiz shell lamp”?" description="It disappears from your store right away. Past orders that include it stay as they are.">
            <UButton color="neutral" variant="outline" label="Delete a product" />
            <template #footer>
              <div class="flex w-full justify-end gap-2">
                <UButton color="neutral" variant="outline" label="Keep product" @click="confirmOpen = false" />
                <UButton color="error" label="Delete product" @click="confirmOpen = false; toast.add({ title: 'Product deleted', description: 'Capiz shell lamp was removed from your store.', color: 'success', icon: 'i-lucide-trash' })" />
              </div>
            </template>
          </UModal>
        </section>

        <section id="forms" class="scroll-mt-6 space-y-4">
          <h2 class="font-display text-2xl font-semibold text-highlighted">Form fields</h2>
          <UCard>
            <div class="grid gap-5 md:grid-cols-2">
              <UFormField label="Product name" help="Shown on your storefront and receipts."><UInput v-model="form.name" class="w-full" /></UFormField>
              <UFormField label="Price"><UInputNumber v-model="form.price" :format-options="{ style: 'currency', currency: 'PHP', currencyDisplay: 'narrowSymbol' }" class="w-full" /></UFormField>
              <UFormField label="SKU" error="SKU ABC-12 is already used by Capiz shell lamp."><UInput v-model="form.sku" class="w-full" /></UFormField>
              <UFormField label="Category"><USelect v-model="form.category" :items="['Home & living', 'Bags', 'Lighting']" class="w-full" /></UFormField>
              <UFormField label="Description" class="md:col-span-2"><UTextarea v-model="form.desc" :rows="3" class="w-full" /></UFormField>
              <div class="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-2">
                <URadioGroup v-model="form.visibility" orientation="horizontal" :items="[{ label: 'Published', value: 'published' }, { label: 'Hidden', value: 'hidden' }]" aria-label="Visibility" />
                <UCheckbox v-model="form.track" label="Track stock" />
                <USwitch v-model="form.home" label="Show on homepage" />
              </div>
            </div>
          </UCard>
        </section>

        <section id="progress" class="scroll-mt-6 space-y-4">
          <h2 class="font-display text-2xl font-semibold text-highlighted">Progress</h2>
          <UCard :ui="{ body: 'space-y-5' }">
            <div><p class="mb-2 text-sm text-muted">Determinate (goal, upload)</p><UProgress :model-value="64" aria-label="64% uploaded" /></div>
            <div><p class="mb-2 text-sm text-muted">Indeterminate (refreshing)</p><UProgress animation="carousel" aria-label="Loading" /></div>
            <div class="flex items-center gap-3"><UIcon name="i-lucide-loader-circle" class="size-6 animate-spin text-primary" /><span class="text-sm text-muted">Spinner for buttons and small areas</span></div>
          </UCard>
        </section>

        <section id="skeletons" class="scroll-mt-6 space-y-4">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div><h2 class="font-display text-2xl font-semibold text-highlighted">Loading skeletons</h2><p class="mt-1 text-muted">Same size and shape as the real content, so nothing jumps when data arrives.</p></div>
            <UButton color="neutral" variant="outline" :label="real ? 'Show skeletons' : 'Show loaded content'" @click="real = !real" />
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <StatCard v-if="real" label="Orders" value="1,046" :delta="8.4" period="vs November" :trend="[40, 44, 41, 52, 49, 57, 61, 60, 66, 72]" />
            <Skeletons v-else kind="stat" />
            <UCard><template #header><p class="font-semibold text-highlighted">Primitives</p><p class="text-sm text-muted">USkeleton</p></template>
              <div class="flex items-center gap-4"><USkeleton class="size-12 rounded-full" /><div class="flex-1 space-y-2"><USkeleton class="h-3 w-3/4" /><USkeleton class="h-2.5 w-1/2" /></div></div>
              <USkeleton class="mt-4 h-16" /></UCard>
            <UCard :ui="{ body: 'p-0 sm:p-0' }"><template #header><p class="font-semibold text-highlighted">List</p><p class="text-sm text-muted">Skeletons kind="list"</p></template><Skeletons kind="list" :rows="3" inset /></UCard>
            <UCard><template #header><p class="font-semibold text-highlighted">Chart</p><p class="text-sm text-muted">Skeletons kind="chart"</p></template><Skeletons kind="chart" /></UCard>
          </div>
        </section>

        <section id="tables" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Tables</h2><p class="mt-1 max-w-[70ch] text-muted">The Orders page is a full UTable in server mode: sorting, row selection with bulk actions, UTabs status filter, UPagination, a sticky header, skeleton rows and empty states.</p></div>
          <div class="flex flex-wrap gap-2">
            <UButton to="/orders" icon="i-lucide-table" label="Open Orders table" />
            <UButton :to="{ path: '/orders', query: { demo: 'empty' } }" color="neutral" variant="outline" label="Preview with no orders" />
            <UButton :to="{ path: '/orders', query: { demo: 'error' } }" color="neutral" variant="outline" label="Preview a load error" />
          </div>
          <div class="grid gap-3 text-sm sm:grid-cols-3">
            <UCard v-for="[t, d] in [['Phones (under 768px)', 'One card per order with number, total, customer, date and both statuses.'], ['Tablets (768px+)', 'Table with order, customer, payment, fulfillment and total. Date sits under the order number.'], ['Desktops (1280px+)', 'Adds date and Ship. Items, channel and email appear at 1536px.']]" :key="t">
              <p class="font-semibold text-highlighted">{{ t }}</p><p class="mt-1 text-muted">{{ d }}</p>
            </UCard>
          </div>
        </section>

        <section id="empty" class="scroll-mt-6 space-y-4">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Empty states</h2><p class="mt-1 text-muted">UEmpty. Say what’s missing and give the next step.</p></div>
          <div class="grid gap-4 lg:grid-cols-3">
            <UCard><UEmpty icon="i-lucide-package" title="No products yet" description="Add your first product to start taking orders." :actions="[{ label: 'Add product', icon: 'i-lucide-plus' }]" /></UCard>
            <UCard><UEmpty icon="i-lucide-search-x" title="No orders match “bagz”" description="Check the spelling, or search by order number." :actions="[{ label: 'Clear search', color: 'neutral', variant: 'outline' }]" /></UCard>
            <UCard><UEmpty icon="i-lucide-wifi-off" title="Orders didn’t load" description="The server didn’t respond. Try again." :actions="[{ label: 'Try again', icon: 'i-lucide-refresh-cw' }]" :ui="{ avatar: 'bg-error/10 text-error' }" /></UCard>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-sm"><span class="me-2 text-muted">Whole empty pages:</span>
            <UButton v-for="p in ['products', 'customers', 'reports']" :key="p" :to="`/${p}`" size="sm" color="neutral" variant="outline" :label="p[0]!.toUpperCase() + p.slice(1)" />
          </div>
        </section>

        <section id="errors" class="scroll-mt-6 space-y-4 pb-8">
          <div><h2 class="font-display text-2xl font-semibold text-highlighted">Error pages</h2><p class="mt-1 text-muted">Full-screen pages at <code class="rounded bg-elevated px-1 text-[13px]">/error/[code]</code>. Any unknown address shows the 404.</p></div>
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <NuxtLink v-for="[c, n, w] in errors" :key="c" :to="`/error/${c}`" class="group rounded-xl border border-default bg-default p-5 transition-colors hover:border-primary">
              <p class="tnum font-display text-4xl font-semibold text-highlighted">{{ c }}</p><p class="mt-2 font-medium text-highlighted">{{ n }}</p><p class="text-sm text-muted">{{ w }}</p>
              <p class="mt-3 text-sm font-medium text-primary group-hover:underline">Open page</p>
            </NuxtLink>
          </div>
        </section>
      </div>
    </div>
  </PagePanel>
</template>
