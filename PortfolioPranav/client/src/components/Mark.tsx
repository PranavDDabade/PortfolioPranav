const symbols = {
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  diagonal: 'M5 19 19 5M8 5h11v11',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M5 12h14M12 5v14',
  down: 'M12 4v16m-6-6 6 6 6-6',
} as const

export type SymbolName = keyof typeof symbols

export function Mark({ name, className = 'size-[18px]' }: { name: SymbolName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={symbols[name]} />
    </svg>
  )
}
