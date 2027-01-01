function WirePath({ d }: { d: string }) {
  return (
    <>
      <path d={d} className="wire-cord" />
      <path d={d} className="wire-shine" />
      <path d={d} className="wire-live" />
    </>
  )
}

/** The lamp's wire. It leaves from under the printed page and waves across to the lamp. The drawing stretches to
    fit the space between them, and the lines keep their thickness. */
export function Wire() {
  return (
    <div className="wire" aria-hidden="true">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" focusable="false">
        <WirePath d="M0 0C0 150 70 235 150 215S270 70 350 80s100 190 190 180S650 60 750 60S1000 120 1000 300" />
      </svg>
    </div>
  )
}

/** The same wire on phones, where it runs down beside the studies instead. */
export function SideWire() {
  return (
    <div className="wire-side" aria-hidden="true">
      <svg viewBox="0 0 64 1000" preserveAspectRatio="none" focusable="false">
        <WirePath d="M28 0C28 70 56 80 56 160S34 260 34 340s24 90 24 180-24 100-24 190 24 80 20 140S20 890 20 1000" />
      </svg>
    </div>
  )
}

/** The lamp above the contact form, and the light it throws. Decorative. */
export function Lamp() {
  return (
    <>
      <svg className="lamp" viewBox="0 103 220 90" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="lamp-shade">
            <stop offset="0" stopColor="#101114" />
            <stop offset="0.3" stopColor="#5b5d63" />
            <stop offset="0.45" stopColor="#2b2c30" />
            <stop offset="0.85" stopColor="#17181b" />
            <stop offset="1" stopColor="#3a3c42" />
          </linearGradient>
          <radialGradient id="lamp-bulb">
            <stop offset="0" stopColor="#fff6dc" />
            <stop offset="0.5" stopColor="#ffd27a" />
            <stop offset="1" stopColor="#c67d12" />
          </radialGradient>
        </defs>
        <path d="M97 104h26l6 18H91z" fill="url(#lamp-shade)" />
        <path d="M84 121h52c34 8 58 30 66 61H18c8-31 32-53 66-61z" fill="url(#lamp-shade)" />
        <ellipse cx="110" cy="182" rx="92" ry="9" fill="url(#lamp-bulb)" className="lamp-bulb" />
      </svg>
      <div className="lamp-light" aria-hidden="true" />
    </>
  )
}
