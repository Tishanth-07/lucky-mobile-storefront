// FILE: components/ui/QuantityStepper.tsx
'use client'
import { Minus, Plus } from 'lucide-react'

interface Props {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
}

export default function QuantityStepper({ value, onChange, min = 1, max = 99 }: Props) {
  const dec = () => { if (value > min) onChange(value - 1) }
  const inc = () => { if (value < max) onChange(value + 1) }

  return (
    <div className="flex items-center border border-border rounded-sm bg-white h-11 w-[120px]">
      <button 
        type="button" 
        onClick={dec} 
        disabled={value <= min}
        className="w-10 h-full flex items-center justify-center text-text-2 disabled:opacity-30 hover:bg-bg transition-colors"
      >
        <Minus size={16} />
      </button>
      <span className="flex-1 text-center font-poppins text-[15px] font-medium text-text">
        {value}
      </span>
      <button 
        type="button" 
        onClick={inc} 
        disabled={value >= max}
        className="w-10 h-full flex items-center justify-center text-text-2 disabled:opacity-30 hover:bg-bg transition-colors"
      >
        <Plus size={16} />
      </button>
    </div>
  )
}