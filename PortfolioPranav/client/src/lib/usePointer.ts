import { useEffect, useRef } from 'react'

/** Writes the mouse position over an element to --px and --py, from -0.5 to 0.5, and back to 0 when it leaves.
    Touch screens and people who ask for less motion keep the still version. */
export function usePointer<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    const able = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!element) return
    let frame = 0

    const write = (x: number, y: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--px', x.toFixed(3))
        element.style.setProperty('--py', y.toFixed(3))
      })
    }
    const move = (event: PointerEvent) => {
      if (!able.matches) return
      const box = element.getBoundingClientRect()
      write((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5)
    }
    const leave = () => write(0, 0)

    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', leave)
    }
  }, [])

  return ref
}
