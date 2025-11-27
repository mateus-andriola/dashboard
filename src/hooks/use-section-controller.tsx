'use client'

import type { LucideIcon } from 'lucide-react'
import { createContext, type PropsWithChildren, useContext } from 'react'

export type SectionData = {
  id: string
  icon: LucideIcon
}

type SectionControllerData = {
  sections: SectionData[]
}

export const SectionControllerContext = createContext<SectionControllerData>(
  {} as unknown as SectionControllerData,
)

export const SectionControllerProvider = ({
  children,
  sections,
}: PropsWithChildren<SectionControllerData>) => {
  return (
    <SectionControllerContext.Provider value={{ sections }}>
      {children}
    </SectionControllerContext.Provider>
  )
}

export const useSectionControllerContext = () =>
  useContext(SectionControllerContext)
