import type { Shot } from '../content/projects'

/** Smaller widths that exist for every screenshot; the original is the largest. */
const WIDTHS = [480, 800, 1200]

export const sourceSet = (shot: Shot) =>
  [
    ...WIDTHS.filter((width) => width < shot.width).map((width) => `/work/${shot.file}-${width}.webp ${width}w`),
    `/work/${shot.file}.webp ${shot.width}w`,
  ].join(', ')

export function Picture({
  shot,
  sizes,
  eager = false,
  className,
  alt = shot.alt,
}: {
  shot: Shot
  sizes: string
  eager?: boolean
  className?: string
  alt?: string
}) {
  return (
    <img
      src={`/work/${shot.file}.webp`}
      srcSet={sourceSet(shot)}
      sizes={sizes}
      alt={alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}
