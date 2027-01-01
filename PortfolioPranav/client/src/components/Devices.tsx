import type { ReactNode } from 'react'
import type { Shot } from '../content/projects'
import { Picture } from './Picture'

type DeviceProps = { shot: Shot; sizes: string; alt?: string; eager?: boolean }

/** A laptop drawn in CSS. It fills the width of its parent. */
export function LaptopFrame({ children }: { children: ReactNode }) {
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <div className="laptop-screen">{children}</div>
      </div>
      <div className="laptop-base" />
    </div>
  )
}

export function Laptop({ overlay, ...props }: DeviceProps & { overlay?: ReactNode }) {
  return (
    <LaptopFrame>
      <Picture {...props} />
      {overlay}
    </LaptopFrame>
  )
}

/** A phone drawn in CSS. It fills the width of its parent. */
export function PhoneFrame({ short = false, children }: { short?: boolean; children: ReactNode }) {
  return (
    <div className="phone">
      <div className={short ? 'phone-screen phone-short' : 'phone-screen'}>{children}</div>
    </div>
  )
}

export function Phone(props: DeviceProps) {
  // Screenshots shorter than the phone's screen are shown whole instead of being cropped at the sides.
  const short = props.shot.width / props.shot.height > 0.55
  return (
    <PhoneFrame short={short}>
      <Picture {...props} />
    </PhoneFrame>
  )
}
