export const peso = (v: number) => '₱' + v.toLocaleString('en-PH', { maximumFractionDigits: 0 })
export const compactPeso = (v: number) => '₱' + Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(v)

export function when(d: Date) {
  const now = new Date()
  const days = Math.floor((new Date(now.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86_400_000)
  const time = d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })
  if (days === 0) return `Today, ${time}`
  if (days === 1) return `Yesterday, ${time}`
  return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })
}
