const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

export const HeartPath =
  'M12 20.5C6.2 16.6 3 13.3 3 9.6 3 7 5 5 7.5 5c1.8 0 3.4.9 4.5 2.5C13.1 5.9 14.7 5 16.5 5 19 5 21 7 21 9.6c0 3.7-3.2 7-9 10.9z'

export function Heart({ filled = false, className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} fill={filled ? 'currentColor' : 'none'} {...p}>
      <path d={HeartPath} />
    </svg>
  )
}

export function Sparkle({ filled, className = 'size-5', ...p }) {
  void filled // outline-only icon; accepts `filled` so it can be swapped with Heart
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M12 7c.6 3 2 4.4 5 5-3 .6-4.4 2-5 5-.6-3-2-4.4-5-5 3-.6 4.4-2 5-5z" />
    </svg>
  )
}

export function Flower({ filled, className = 'size-5', ...p }) {
  void filled // outline-only icon; accepts `filled` so it can be swapped with Heart
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10c-1.5-2.5-1.5-5 0-6.5 1.5 1.5 1.5 4 0 6.5zM14 12c2.5-1.5 5-1.5 6.5 0-1.5 1.5-4 1.5-6.5 0zM12 14c1.5 2.5 1.5 5 0 6.5-1.5-1.5-1.5-4 0-6.5zM10 12c-2.5 1.5-5 1.5-6.5 0 1.5-1.5 4-1.5 6.5 0z" />
    </svg>
  )
}

export function Envelope({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  )
}

export function Calendar({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  )
}

export function Clock({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function Pin({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function Hanger({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <path d="M10 6.5a2 2 0 1 1 2.8 1.8c-.5.2-.8.7-.8 1.2V11M12 11l-8.2 5.6c-.9.6-.5 2 .6 2h15.2c1.1 0 1.5-1.4.6-2z" />
    </svg>
  )
}

export function ArrowDown({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  )
}

export function Download({ className = 'size-5', ...p }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...p}>
      <path d="M12 4v11M7 10l5 5 5-5M5 19.5h14" />
    </svg>
  )
}
