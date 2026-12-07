<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'

/** Signed-in shell: collapsible, resizable sidebar (a slide-over below 1024px) around each page's UDashboardPanel. */
const open = ref(false)
const { user, signOut } = useSession()
const toast = useToast()

const close = () => { open.value = false }
const store: NavigationMenuItem[] = [
  { label: 'Dashboard', icon: 'i-lucide-house', to: '/dashboard', onSelect: close },
  { label: 'Orders', icon: 'i-lucide-shopping-bag', to: '/orders', badge: '6', onSelect: close },
  { label: 'Products', icon: 'i-lucide-package', to: '/products', onSelect: close },
  { label: 'Customers', icon: 'i-lucide-users', to: '/customers', onSelect: close },
  { label: 'Reports', icon: 'i-lucide-chart-column', to: '/reports', onSelect: close },
]
const system: NavigationMenuItem[] = [
  { label: 'UI kit', icon: 'i-lucide-layers', to: '/ui-kit', onSelect: close },
  { label: 'Settings', icon: 'i-lucide-settings', to: '/settings', onSelect: close },
]
const userMenu = computed<DropdownMenuItem[][]>(() => [
  [{ type: 'label', label: user.value?.name, description: user.value?.email } as DropdownMenuItem],
  [{ label: 'Settings', icon: 'i-lucide-settings', to: '/settings' }],
  [{
    label: 'Sign out', icon: 'i-lucide-log-out', color: 'error',
    onSelect: () => { signOut(); navigateTo('/login'); toast.add({ title: 'Signed out', description: 'See you next time.', icon: 'i-lucide-log-out' }) },
  }],
])
</script>

<template>
  <UDashboardGroup unit="rem" storage="local" storage-key="liwayway-dashboard">
    <UDashboardSidebar
      id="main" v-model:open="open" collapsible resizable :default-size="16" :min-size="14" :max-size="20"
      class="bg-elevated/40" :ui="{ footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <NuxtLink to="/dashboard" class="flex items-center" :class="collapsed ? 'mx-auto' : 'px-1'"><AppLogo :text="!collapsed" /></NuxtLink>
      </template>

      <template #default="{ collapsed }">
        <p v-if="!collapsed" class="px-2.5 pt-2 text-xs font-medium text-dimmed">Store</p>
        <UNavigationMenu :collapsed="collapsed" :items="store" orientation="vertical" tooltip popover />
        <p v-if="!collapsed" class="px-2.5 pt-4 text-xs font-medium text-dimmed">System</p>
        <UNavigationMenu :collapsed="collapsed" :items="system" orientation="vertical" tooltip popover />

        <div v-if="!collapsed" class="relative mt-auto overflow-hidden rounded-xl bg-[var(--app-dusk)] p-4 text-white">
          <div class="sunburst absolute inset-0 opacity-80 [--sun-x:100%] [--sun-y:0%]" aria-hidden="true" />
          <div class="relative">
            <p class="text-sm font-semibold">Holiday sale starts Dec 12</p>
            <p class="mt-1 text-xs text-white/70">Set discounts before Dec 10 so they go live on time.</p>
            <UButton to="/products" size="sm" color="neutral" variant="solid" class="mt-3 bg-white text-stone-900 hover:bg-white/90" label="Set up discounts" @click="close" />
          </div>
        </div>
      </template>

      <template #footer="{ collapsed }">
        <UDropdownMenu :items="userMenu" :content="{ align: 'center', collisionPadding: 12 }" :ui="{ content: collapsed ? 'w-48' : 'w-(--reka-dropdown-menu-trigger-width)' }">
          <UButton
            :avatar="{ alt: user?.name, size: 'sm' }" :label="collapsed ? undefined : user?.name" color="neutral" variant="ghost" block
            :square="collapsed" trailing-icon="i-lucide-chevrons-up-down" class="data-[state=open]:bg-elevated" :ui="{ trailingIcon: 'text-dimmed' }"
          />
        </UDropdownMenu>
      </template>
    </UDashboardSidebar>

    <slot />
  </UDashboardGroup>
</template>
