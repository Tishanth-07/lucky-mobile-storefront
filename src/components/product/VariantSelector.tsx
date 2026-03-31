'use client'

interface VariantSelectorProps {
  label: string
  options: string[]
  value?: string
  onChange: (value: string) => void
  type?: 'chip' | 'color'
}

export default function VariantSelector({
  label,
  options,
  value,
  onChange,
  type = 'chip',
}: VariantSelectorProps) {
  if (!options.length) return null

  return (
    <div className="mb-5">
      <p className="text-xs font-semibold text-text-secondary mb-2">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => {
          const active = value === opt
          if (type === 'color') {
            return (
              <button
                key={opt}
                onClick={() => onChange(opt)}
                className="flex items-center gap-2"
              >
                <span
                  className={[
                    'w-6 h-6 rounded-full border',
                    active ? 'border-lime bg-lime-light' : 'border-grey-strong bg-white',
                  ].join(' ')}
                />
                <span className={active ? 'text-text-primary text-sm font-semibold' : 'text-text-secondary text-sm'}>
                  {opt}
                </span>
              </button>
            )
          }

          return (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className={[
                'variant-chip',
                active ? 'variant-chip-active' : '',
              ].join(' ')}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}