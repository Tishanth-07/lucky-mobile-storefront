'use client'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
}

export default function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer
                      select-none group">
      <div
        onClick={() => onChange(!checked)}
        className={[
          'w-11 h-6 rounded-full relative transition-colors duration-200',
          checked ? 'bg-lime' : 'bg-grey-strong',
        ].join(' ')}
      >
        <div
          className={[
            'absolute top-1 w-4 h-4 bg-white rounded-full',
            'shadow-sm transition-all duration-200',
            checked ? 'left-6' : 'left-1',
          ].join(' ')}
        />
      </div>
      {label && (
        <span className="text-sm text-text-secondary group-hover:text-text-primary
                         transition-colors">
          {label}
        </span>
      )}
    </label>
  )
}