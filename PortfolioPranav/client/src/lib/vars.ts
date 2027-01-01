import type { CSSProperties } from 'react'

/** Passes content values, such as a project's colour or a step's position, to the stylesheet. */
export const vars = (values: Record<string, string | number>) =>
  Object.fromEntries(Object.entries(values).map(([name, value]) => [`--${name}`, value])) as CSSProperties
