export interface Notice { id: number, icon: string, title: string, body: string, time: string, read: boolean }

/** Notifications feed for the bell. Swap the seed data for your API. */
export function useFeed() {
  const items = useState<Notice[]>('feed', () => [
    { id: 1, icon: 'i-lucide-shopping-bag', title: 'New order #1048', body: 'Miguel Santos ordered 3 items for ₱4,250', time: '2 min ago', read: false },
    { id: 2, icon: 'i-lucide-triangle-alert', title: 'Low stock', body: 'Rattan tote bag has 4 units left', time: '38 min ago', read: false },
    { id: 3, icon: 'i-lucide-user-plus', title: 'New customer', body: 'Bea Lim created an account', time: '1 h ago', read: false },
    { id: 4, icon: 'i-lucide-wallet', title: 'Payout sent', body: '₱182,400 was sent to your bank', time: 'Yesterday', read: true },
  ])
  const unread = computed(() => items.value.filter(n => !n.read).length)
  const markRead = (id: number) => { items.value = items.value.map(n => n.id === id ? { ...n, read: true } : n) }
  const markAllRead = () => { items.value = items.value.map(n => ({ ...n, read: true })) }
  return { items, unread, markRead, markAllRead }
}
