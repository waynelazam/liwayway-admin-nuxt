<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'

/** Every signed-in page: UDashboardPanel + navbar (sidebar toggle, title, search, theme, notifications). */
defineProps<{ id: string, title: string }>()
const phone = useMediaQuery('(max-width: 639px)')
const { unread } = useFeed()
const toast = useToast()
const bellOpen = ref(false)
const themeOpen = ref(false)
</script>

<template>
  <UDashboardPanel :id="id" :ui="{ body: 'p-4 sm:p-6 lg:p-8' }">
    <template #header>
      <UDashboardNavbar :title="title" :ui="{ title: 'font-display text-base' }">
        <template #leading><UDashboardSidebarCollapse /></template>
        <template #right>
          <UButton
            class="hidden md:flex w-60 justify-start text-muted" color="neutral" variant="outline" icon="i-lucide-search"
            label="Search orders, products…" @click="toast.add({ title: 'Search isn’t wired up yet', description: 'Connect it to your search API.' })"
          >
            <template #trailing><UKbd value="meta" class="ml-auto" /><UKbd value="K" /></template>
          </UButton>

          <!-- Theme: popover on larger screens, bottom drawer on phones -->
          <UDrawer v-if="phone" v-model:open="themeOpen" title="Theme" :ui="{ body: 'pb-6' }">
            <UButton color="neutral" variant="ghost" icon="i-lucide-palette" aria-label="Theme and appearance" />
            <template #body><ThemeControls /></template>
          </UDrawer>
          <UPopover v-else :content="{ align: 'end' }">
            <UTooltip text="Theme"><UButton color="neutral" variant="ghost" icon="i-lucide-palette" aria-label="Theme and appearance" /></UTooltip>
            <template #content>
              <div class="w-80 p-4">
                <ThemeControls />
                <UButton to="/settings" variant="link" block class="mt-2" label="More appearance settings" />
              </div>
            </template>
          </UPopover>

          <!-- Notifications: popover on larger screens, bottom drawer on phones -->
          <UDrawer v-if="phone" v-model:open="bellOpen" :ui="{ content: 'max-h-[85svh]', body: 'p-0', container: 'p-0' }">
            <UChip :text="unread || undefined" :show="unread > 0" color="error" size="3xl" inset>
              <UButton color="neutral" variant="ghost" icon="i-lucide-bell" :aria-label="`Notifications, ${unread} unread`" />
            </UChip>
            <template #content><NotificationsPanel in-drawer @navigate="bellOpen = false" /></template>
          </UDrawer>
          <UPopover v-else v-model:open="bellOpen" :content="{ align: 'end' }">
            <UTooltip text="Notifications">
              <UChip :text="unread || undefined" :show="unread > 0" color="error" size="3xl" inset>
                <UButton color="neutral" variant="ghost" icon="i-lucide-bell" :aria-label="`Notifications, ${unread} unread`" />
              </UChip>
            </UTooltip>
            <template #content>
              <div class="flex max-h-[min(560px,80svh)] w-96 flex-col"><NotificationsPanel @navigate="bellOpen = false" /></div>
            </template>
          </UPopover>
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-7xl min-w-0"><slot /></div>
    </template>
  </UDashboardPanel>
</template>
