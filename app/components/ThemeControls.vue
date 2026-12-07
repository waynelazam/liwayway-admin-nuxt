<script setup lang="ts">
/** Theme picker. 'compact' for the navbar popover / phone drawer, 'full' for Settings with light + dark previews. */
withDefaults(defineProps<{ layout?: 'compact' | 'full' }>(), { layout: 'compact' })
const colorMode = useColorMode()
const { accent, setAccent, accents } = useAccent()
const modes = [
  { value: 'light', label: 'Light', icon: 'i-lucide-sun' },
  { value: 'dark', label: 'Dark', icon: 'i-lucide-moon' },
  { value: 'system', label: 'System', icon: 'i-lucide-monitor' },
]
function setMode(v: string) {
  const root = document.documentElement
  root.classList.add('theme-transition')
  setTimeout(() => root.classList.remove('theme-transition'), 250)
  colorMode.preference = v
}
/** Swatch shade that matches the current mode */
const swatch = (id: string) => `var(--color-${id}-${colorMode.value === 'dark' ? 400 : 500})`
</script>

<template>
  <div class="space-y-5">
    <div>
      <p id="mode-label" class="mb-2 text-sm font-medium text-highlighted">Appearance</p>
      <div role="radiogroup" aria-labelledby="mode-label" class="grid grid-cols-3 gap-1 rounded-lg bg-elevated p-1" :class="layout === 'full' && 'max-w-md'">
        <button
          v-for="m in modes" :key="m.value" type="button" role="radio" :aria-checked="colorMode.preference === m.value"
          class="flex h-9 items-center justify-center gap-1.5 rounded-md text-sm font-medium transition-colors"
          :class="colorMode.preference === m.value ? 'bg-default text-highlighted shadow-xs' : 'text-muted hover:text-highlighted'"
          @click="setMode(m.value)"
        >
          <UIcon :name="m.icon" class="size-4" /> {{ m.label }}
        </button>
      </div>
      <p v-if="colorMode.preference === 'system'" class="mt-2 text-xs text-muted">Following your device: {{ colorMode.value }} right now.</p>
    </div>

    <div>
      <p id="accent-label" class="mb-2 text-sm font-medium text-highlighted">Theme color</p>
      <div v-if="layout === 'compact'" role="radiogroup" aria-labelledby="accent-label" class="grid grid-cols-3 gap-1.5">
        <button
          v-for="a in accents" :key="a.id" type="button" role="radio" :aria-checked="accent === a.id"
          class="flex flex-col items-center gap-1.5 rounded-lg py-2.5 text-xs transition-colors hover:bg-elevated"
          :class="accent === a.id ? 'bg-elevated font-semibold text-highlighted' : 'text-muted'" @click="setAccent(a.id)"
        >
          <span class="grid size-8 place-items-center rounded-full" :style="{ background: swatch(a.id) }">
            <UIcon v-if="accent === a.id" name="i-lucide-check" class="size-4 text-inverted" />
          </span>
          {{ a.name }}
        </button>
      </div>
      <div v-else role="radiogroup" aria-labelledby="accent-label" class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <button
          v-for="a in accents" :key="a.id" type="button" role="radio" :aria-checked="accent === a.id"
          class="overflow-hidden rounded-xl border-2 bg-default text-left transition-colors"
          :class="accent === a.id ? 'border-primary' : 'border-default hover:border-accented'" @click="setAccent(a.id)"
        >
          <div class="grid grid-cols-2" aria-hidden="true">
            <div v-for="dark in [false, true]" :key="String(dark)" class="flex h-24 gap-1.5 p-2.5" :class="dark ? 'bg-stone-900' : 'bg-stone-100'">
              <div class="w-4 rounded-sm pt-1.5" :class="dark ? 'bg-stone-800' : 'bg-white'">
                <div class="mx-auto size-2 rounded-full" :style="{ background: `var(--color-${a.id}-${dark ? 400 : 500})` }" />
              </div>
              <div class="flex flex-1 flex-col gap-1.5 rounded-sm p-2" :class="dark ? 'bg-stone-800' : 'bg-white'">
                <div class="h-1.5 w-3/4 rounded-full" :class="dark ? 'bg-stone-700' : 'bg-stone-200'" />
                <div class="h-1.5 w-1/2 rounded-full" :class="dark ? 'bg-stone-700' : 'bg-stone-200'" />
                <div class="mt-auto flex items-end gap-1">
                  <div v-for="(h, i) in [40, 65, 50, 85]" :key="i" class="w-2 rounded-t-[2px]" :style="{ height: `${h / 4}px`, background: `var(--color-${a.id}-${dark ? 400 : 500})` }" />
                  <div class="ml-auto h-3 w-7 rounded-[3px]" :style="{ background: `var(--color-${a.id}-${dark ? 400 : 500})` }" />
                </div>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-3 border-t border-default px-4 py-3">
            <span class="size-4 shrink-0 rounded-full" :style="{ background: swatch(a.id) }" />
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-semibold text-highlighted">{{ a.name }}</span>
              <span class="block text-xs text-muted">{{ a.description }}</span>
            </span>
            <UIcon v-if="accent === a.id" name="i-lucide-circle-check" class="size-5 text-primary" />
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
