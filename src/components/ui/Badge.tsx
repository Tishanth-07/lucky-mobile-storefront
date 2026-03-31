interface BadgeProps {
  label: string
  variant?: 'lime' | 'sale' | 'neutral'
}

export default function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const classes =
    variant === 'lime'
      ? 'badge-lime'
      : variant === 'sale'
      ? 'badge-sale'
      : 'bg-grey-bg border border-grey-border text-text-secondary text-[10px] font-bold px-2.5 py-0.5 rounded-sm'

  return <span className={classes}>{label}</span>
}
