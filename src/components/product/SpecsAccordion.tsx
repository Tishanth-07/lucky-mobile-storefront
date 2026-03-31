// FILE: components/product/SpecsAccordion.tsx
import { ProductSpecs } from '@/types'

interface Props { specs: ProductSpecs; description?: string }

export default function SpecsAccordion({ specs, description }: Props) {
  const tableData = [
    { section: 'Screen', items: [
      { label: 'Screen diagonal', value: specs.display?.match(/\d+\.?\d*[""]/) || '6.1"' },
      { label: 'Resolution', value: specs.display?.match(/\d{3,4}[×x]\d{3,4}/) || '2556×1179' },
      { label: 'Refresh rate', value: "120 Hz" },
      { label: 'Screen type', value: "OLED" }
    ]},
    { section: 'Processing', items: [
      { label: 'CPU', value: specs.chip || "Apple A16 Bionic" },
      { label: 'Operating System', value: specs.os || "iOS 17" }
    ]},
    { section: 'Power & Battery', items: [
      { label: 'Battery Capacity', value: specs.battery?.split(',')[0] || "3,200 mAh" },
      { label: 'Charging', value: specs.battery?.split(',')[1]?.trim() || "Fast charging" }
    ]}
  ]

  return (
    <div className="bg-white border border-border rounded-md p-8 md:p-12 mb-12">
      <h2 className="font-poppins text-[24px] font-bold text-text mb-8">Specification Details</h2>
      
      {description && (
        <p className="font-poppins text-[15px] text-text-2 leading-relaxed mb-10 max-w-3xl">
          {description}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
        {tableData.map(group => (
          <div key={group.section}>
            <h3 className="font-poppins text-[16px] font-bold text-text border-b border-border pb-3 mb-4">{group.section}</h3>
            <ul className="space-y-4">
              {group.items.map(item => (
                <li key={item.label} className="flex justify-between items-start border-b border-dashed border-border-2 pb-2">
                  <span className="font-poppins text-[14px] text-text-2">{item.label}</span>
                  <span className="font-poppins text-[14px] font-medium text-text text-right max-w-[60%]">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}