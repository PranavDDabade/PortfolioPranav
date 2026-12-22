import { Fragment } from 'react'

export function SplitWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/)
  return (
    <span aria-hidden="true">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-top">
            <span data-word className="inline-block will-change-[transform,opacity]">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  )
}
