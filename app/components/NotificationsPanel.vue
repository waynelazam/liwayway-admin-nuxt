<script setup lang="ts">
/** Bell feed. Shown in a UPopover on desktop and a UDrawer (bottom sheet) on phones. */
defineProps<{ inDrawer?: boolean }>()
const emit = defineEmits<{ navigate: [] }>()
const { items, unread, markRead, markAllRead } = useFeed()
</script>

<template>
  <div class="flex max-h-[inherit] min-h-0 flex-col">
    <div class="flex items-center justify-between gap-3 border-b border-default px-4 py-3">
      <p class="font-semibold text-highlighted">
        Notifications <span v-if="unread" class="tnum ml-1 text-sm font-normal text-muted">{{ unread }} new</span>
      </p>
      <UButton variant="ghost" size="sm" icon="i-lucide-check-check" :disabled="!unread" label="Mark all as read" @click="markAllRead" />
    </div>
    <ul class="min-h-0 flex-1 divide-y divide-default overflow-y-auto overscroll-contain">
      <li v-for="n in items" :key="n.id">
        <button type="button" class="flex w-full gap-3 px-4 py-3 text-left hover:bg-elevated/60" @click="markRead(n.id)">
          <span class="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full" :class="n.read ? 'bg-elevated text-muted' : 'bg-primary/10 text-primary'">
            <UIcon :name="n.icon" class="size-4" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm text-highlighted" :class="!n.read && 'font-semibold'">{{ n.title }}</span>
            <span class="block text-sm text-muted">{{ n.body }}</span>
            <span class="mt-1 block text-xs text-dimmed">{{ n.time }}</span>
          </span>
          <span v-if="!n.read" class="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />
        </button>
      </li>
    </ul>
    <ULink to="/ui-kit#notifications" class="flex items-center justify-center gap-2 border-t border-default px-4 py-3 text-sm font-medium text-primary hover:bg-elevated/60" @click="emit('navigate')">
      See all notifications
    </ULink>
  </div>
</template>
