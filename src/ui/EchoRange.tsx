import type { CSSProperties } from 'react'

export function EchoRange({ label, max, value, stops, onChange, clickStops = true }: {
  label: string
  max: number
  value: number
  stops: ReadonlyArray<{ value: number; label: string | number; ariaLabel?: string }>
  onChange: (value: number) => void
  clickStops?: boolean
}) {
  const position = (point: number) => point / Math.max(1, max)
  return <div className="echo-range" style={{ '--echo-range-progress': position(value) } as CSSProperties}>
    <input aria-label={label} type="range" min={0} max={max} step={1} value={value}
      disabled={!max} onChange={(event) => onChange(Number(event.target.value))}/>
    <div className="echo-range-ticks" aria-hidden={clickStops ? undefined : true}>
      {stops.map((stop) => {
        const style = { left: position(stop.value) * 100 + '%' }
        const className = value === stop.value ? 'active' : undefined
        return clickStops
          ? <button type="button" key={stop.value} style={style} className={className}
              aria-label={stop.ariaLabel} aria-pressed={value === stop.value}
              onClick={() => onChange(stop.value)}>{stop.label}</button>
          : <span key={stop.value} style={style} className={className}>{stop.label}</span>
      })}
    </div>
  </div>
}
