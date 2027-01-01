/** Line drawings of two real screens, shown beside the finished versions. Decorative. */

export function PhoneWireframe() {
  return (
    <svg viewBox="0 0 180 360" className="wireframe" aria-hidden="true" focusable="false">
      <path d="M0 62h180" />
      <path d="M16 28h92M16 44h60" className="wf-text" />
      <rect x="14" y="76" width="152" height="26" rx="6" />
      <rect x="14" y="114" width="152" height="66" rx="8" />
      <path d="M26 130h72M26 142h108" className="wf-text" />
      <rect x="26" y="152" width="74" height="18" rx="6" className="wf-accent" />
      {[192, 230, 268, 306].map((y) => (
        <g key={y}>
          <rect x="14" y={y} width="152" height="30" rx="7" />
          <path d={`M26 ${y + 11}h34M26 ${y + 20}h54`} className="wf-text" />
          <rect x="116" y={y + 8} width="38" height="14" rx="5" />
        </g>
      ))}
    </svg>
  )
}

export function LaptopWireframe() {
  return (
    <svg viewBox="0 0 320 200" className="wireframe" aria-hidden="true" focusable="false">
      <circle cx="33" cy="13" r="5" />
      <path d="M43 13h26M126 13h14M148 13h18M174 13h14" className="wf-text" />
      <rect x="27" y="26" width="152" height="114" rx="6" />
      <path d="M38 46h84M38 58h62M38 70h74" className="wf-heading" />
      <path d="M38 102h112M38 109h84" className="wf-text" />
      <rect x="37" y="120" width="46" height="12" rx="3" className="wf-accent" />
      <rect x="88" y="120" width="24" height="12" rx="3" />
      <path d="M28 158h70M28 169h54" className="wf-heading" />
      <rect x="27" y="182" width="86" height="30" rx="5" />
      <rect x="118" y="182" width="86" height="30" rx="5" />
    </svg>
  )
}
