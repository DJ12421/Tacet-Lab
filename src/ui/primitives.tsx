import type { HTMLAttributes, PropsWithChildren, ReactNode } from 'react'

export function Icon({ name }: { name: 'home' | 'scan' | 'calculator' | 'echo' | 'backpack' | 'weapon' | 'build' | 'team' | 'optimize' | 'download' | 'upload' | 'lock' | 'unlock' | 'discard' | 'trash' | 'edit' | 'plus' | 'info' | 'settings' | 'more' | 'donations' | 'discord' | 'github' | 'chevron' }) {
  const paths: Record<typeof name, ReactNode> = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></>,
    scan: <><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M7 12h10M12 7v10"/></>,
    calculator: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6m-6 5h.01m5.99 0h.01M9 16h.01m5.99 0h.01"/></>,
    echo: <>
      <g transform="translate(-1.2 -1.2) scale(1.1)">
        <path fill="currentColor" stroke="none" fillRule="evenodd" d="m12 9.2-6.4 4.9L12 21l6.4-6.9L12 9.2Zm0 3.2 2.5 1.8-2.5 3-2.5-3 2.5-1.8Z"/>
        <path fill="currentColor" stroke="none" d="m11.2 8.1-4-2.8L9.4 2l3.3 2.3-1.5 3.8Zm2.1.5 1.4-4.1L17.6 2l1.3 2.7-3.5 4.1-2.1-.2Z"/>
      </g>
    </>,
    backpack: <><path d="M7 8V6a5 5 0 0 1 10 0v2"/><path d="M5 8h14l1 13H4L5 8Z"/><path d="M8 13h8v5H8z"/><path d="M4.5 12H3v6h1M19.5 12H21v6h-1"/></>,
    weapon: <>
      <g fill="currentColor" stroke="none" transform="rotate(-45 12 12)">
        <path d="m12 1.2 2.4 1.7-1.5 9.2h-1.8L9.6 2.9 12 1.2Z"/>
        <path d="M7.8 11.2h8.4v2.5H7.8zM10.8 13.2h2.4v6.5h-2.4zM9.7 19.2h4.6v2.5H9.7z"/>
      </g>
      <g fill="currentColor" stroke="none" transform="rotate(45 12 12)">
        <path d="m12 1.2 2.4 1.7-1.5 9.2h-1.8L9.6 2.9 12 1.2Z"/>
        <path d="M7.8 11.2h8.4v2.5H7.8zM10.8 13.2h2.4v6.5h-2.4zM9.7 19.2h4.6v2.5H9.7z"/>
      </g>
    </>,
    build: <><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></>,
    team: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3.5 20c.5-5 2.5-7 5.5-7s5 2 5.5 7M14 15c3.5 0 5.5 1.5 6 5"/></>,
    optimize: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></>,
    upload: <><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></>,
    lock: <><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    unlock: <><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M16 10V7a4 4 0 0 0-7.7-1.5"/></>,
    discard: <><circle cx="12" cy="12" r="8"/><path d="m6.4 17.6 11.2-11.2"/></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/></>,
    edit: <><path d="m4 20 4.5-1 10-10-3.5-3.5-10 10L4 20Z"/><path d="m13.5 7 3.5 3.5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7h.01"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    more: <><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/></>,
    donations: <>
      <path fill="currentColor" stroke="none" d="M12 11.5 5.9 6.3C4.2 4.9 4.4 2.6 5.8 1.5c1.7-1.3 3.9-.6 6.2 1.6 2.3-2.2 4.5-2.9 6.2-1.6 1.4 1.1 1.6 3.4-.1 4.8L12 11.5Z"/>
      <g stroke="currentColor" strokeWidth="1.5">
        <path d="m6.3 9.3-3.4 1.4L1 14.1l8.2 3.5 2.8-3.3 2.8 3.3 8.2-3.5-1.9-3.4-3.4-1.4M2.9 10.7 12 14.3l9.1-3.6"/>
        <path d="M3 15v4.1l9 4 9-4V15M12 14.3v8.8"/>
      </g>
    </>,
    discord: <path fill="currentColor" stroke="none" d="M19.3 5.4A16 16 0 0 0 15.4 4l-.5 1.1a14.7 14.7 0 0 0-5.8 0L8.6 4a16 16 0 0 0-3.9 1.4C2.2 9.1 1.5 12.7 1.8 16.2a16 16 0 0 0 4.8 2.4l1.2-1.7-1.8-.8.4-.3c3.5 1.6 7.7 1.6 11.2 0l.4.3-1.8.8 1.2 1.7a16 16 0 0 0 4.8-2.4c.4-4.1-.7-7.7-2.9-10.8ZM8.7 14.2c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2Zm6.6 0c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2Z"/>,
    github: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.77.6-3.36-1.18-3.36-1.18-.45-1.14-1.1-1.45-1.1-1.45-.9-.61.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.21-.25-4.53-1.1-4.53-4.93 0-1.09.39-1.98 1.03-2.67-.1-.26-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 5.7c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.38.1 2.64.64.69 1.03 1.58 1.03 2.67 0 3.84-2.32 4.68-4.54 4.92.36.31.68.92.68 1.85v2.91c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>,
    chevron: <path d="m7 9 5 5 5-5"/>
  }
  return <svg className={`icon${name === 'plus' ? ' icon-plus' : ''}`} viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

export function Panel({ children, className = '', ...props }: PropsWithChildren<HTMLAttributes<HTMLElement>>) {
  return <section className={`panel ${className}`} {...props}>{children}</section>
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: ReactNode }) {
  return <header className="page-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{actions && <div className="header-actions">{actions}</div>}</header>
}
