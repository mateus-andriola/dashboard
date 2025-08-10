'use client'
import { useEffect, useRef, useState } from 'react'

export function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const frameRate = 1000 / 60
  const totalFrames = Math.round(duration / frameRate)
  const animationFrameId = useRef<number>(0)

  useEffect(() => {
    let frame = 0

    const counter = () => {
      frame++
      const progress = frame / totalFrames
      const currentCount = Math.round(end * progress)

      setCount(currentCount)

      if (frame < totalFrames) {
        animationFrameId.current = requestAnimationFrame(counter)
      }
    }

    animationFrameId.current = requestAnimationFrame(counter)

    return () => cancelAnimationFrame(animationFrameId.current)
  }, [end, duration, totalFrames])

  return count
}
