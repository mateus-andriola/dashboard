'use client'

import { type PropsWithChildren, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { GridItem } from './grid-item'

type SectionProps = PropsWithChildren<{
  id: string
}>

export const Section = ({ children, id }: SectionProps) => {
  const [, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 500)
  }, [])

  const element = document.getElementById(id)

  if (!element) return null

  return createPortal(<GridItem>{children}</GridItem>, element)
}
