'use client'

import { useSectionControllerContext } from '@/hooks/use-section-controller'

import { SectionPortal } from './section-portal'

export function SectionWrapper() {
  const { sections } = useSectionControllerContext()

  return (
    <>
      {sections.map((sec) => (
        <SectionPortal key={sec.id} sec={sec} />
      ))}
    </>
  )
}
