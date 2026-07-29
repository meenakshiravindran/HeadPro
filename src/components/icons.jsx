const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function IconWind(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2 8h13a3 3 0 1 0-3-3" />
      <path d="M2 13h17a3 3 0 1 1-3 3" />
      <path d="M2 18h9a2.5 2.5 0 1 0-2.5-2.5" />
    </svg>
  )
}

export function IconStretch(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h4M16 12h4M8 12a4 4 0 0 1 8 0" />
      <path d="M4 8v8M20 8v8" />
    </svg>
  )
}

export function IconDroplet(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.5s6.5 7.2 6.5 12a6.5 6.5 0 1 1-13 0c0-4.8 6.5-12 6.5-12Z" />
    </svg>
  )
}

export function IconLayers(props) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  )
}

export function IconTrash(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </svg>
  )
}

export function IconPocket(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4h16v16H4z" />
      <path d="M4 10h16M9 10v4l3 2 3-2v-4" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...base} strokeWidth={2.2} {...props}>
      <path d="m5 12 5 5L19 7" />
    </svg>
  )
}

export function IconX(props) {
  return (
    <svg {...base} strokeWidth={2.2} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconWarn(props) {
  return (
    <svg {...base} strokeWidth={2.2} {...props}>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.3 3.9 2.6 17a1.8 1.8 0 0 0 1.6 2.7h15.6a1.8 1.8 0 0 0 1.6-2.7L13.7 3.9a1.8 1.8 0 0 0-3.4 0Z" />
    </svg>
  )
}

export function IconArrow(props) {
  return (
    <svg {...base} strokeWidth={2} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconBox(props) {
  return (
    <svg {...base} {...props}>
      <path d="m3 8 9-5 9 5-9 5-9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </svg>
  )
}

export function IconShield(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 6v6c0 5 3.2 7.8 7 9 3.8-1.2 7-4 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function IconMessage(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5h16v11H8l-4 4V5Z" />
    </svg>
  )
}

export function IconHelp(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 4.8 1c0 1.5-2.3 1.8-2.3 3.5" />
      <path d="M12 17h.01" />
    </svg>
  )
}

export const featureIcons = {
  wind: IconWind,
  stretch: IconStretch,
  droplet: IconDroplet,
  layers: IconLayers,
  trash: IconTrash,
  pocket: IconPocket,
}
