export type AccentId = 'azure' | 'teal' | 'forest' | 'plum' | 'berry' | 'slate'

export interface Accent { id: AccentId, name: string, description: string }

/** Keep in sync with app/assets/css/palettes.css */
export const ACCENTS: Accent[] = [
  { id: 'azure', name: 'Azure', description: 'Clear sky blue, the default' },
  { id: 'teal', name: 'Teal', description: 'Calm sea green' },
  { id: 'forest', name: 'Forest', description: 'Deep leaf green' },
  { id: 'plum', name: 'Plum', description: 'Muted violet' },
  { id: 'berry', name: 'Berry', description: 'Soft crimson' },
  { id: 'slate', name: 'Slate', description: 'Neutral blue-grey' },
]

const KEY = 'liwayway.accent'

/** Theme accent: swaps Nuxt UI's primary color at runtime and remembers it on this device. */
export function useAccent() {
  const appConfig = useAppConfig()
  const accent = useState<AccentId>('accent', () => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch {}
    const id = (ACCENTS.some(a => a.id === saved) ? saved : 'azure') as AccentId
    appConfig.ui.colors.primary = id
    return id
  })

  function setAccent(id: AccentId) {
    const root = document.documentElement
    root.classList.add('theme-transition')
    setTimeout(() => root.classList.remove('theme-transition'), 250)
    accent.value = id
    appConfig.ui.colors.primary = id
    try { localStorage.setItem(KEY, id) } catch {}
  }

  return { accent: readonly(accent), setAccent, accents: ACCENTS }
}
