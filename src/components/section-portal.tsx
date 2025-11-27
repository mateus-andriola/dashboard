'use client'
import { useState } from 'react'

import type { SectionData } from '@/hooks/use-section-controller'

type Props = {
  sec: SectionData
}

export function SectionPortal({ sec }: Props) {
  const [visible, setIsVisible] = useState(true)
  const Icon = sec.icon

  const onToggle = () => setIsVisible((prev) => !prev)

  return (
    <div>
      <button onClick={onToggle} className="w-8 h-8 grid place-items-center">
        <Icon />
      </button>
      <div style={{ display: !visible ? 'none' : undefined }} id={sec.id} />
    </div>
  )
}
