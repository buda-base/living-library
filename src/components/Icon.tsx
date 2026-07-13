type IconProps = {
  name: string
  className?: string
  style?: React.CSSProperties
}

/** Material Symbols Outlined glyph. `name` is the ligature, e.g. "search". */
export default function Icon({ name, className, style }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${className ?? ""}`} style={style} aria-hidden>
      {name}
    </span>
  )
}
