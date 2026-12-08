interface StatusBadgeProps {
  status: 'live' | 'coming-soon'
  label: string
  className?: string
}

/**
 * Availability label for a product that is not live yet ("Coming soon").
 * Live products show no badge: being on the site already says they are
 * available (owner decision, 2026-12-08).
 */
export function StatusBadge({ status, label, className = '' }: StatusBadgeProps) {
  if (status === 'live') return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/60 border border-white/20 ${className}`}
    >
      {label}
    </span>
  )
}
