interface ServiceStampProps {
  code: string
  className?: string
}

/**
 * Restrained Japanese print-inspired micro-artwork seals for each service family.
 * Uses only Forest Ink (#30332D), Clay Terracotta (#A65D48), and Rice Paper (#F2EEE4).
 */
export function ServiceStamp({ code, className }: ServiceStampProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className ?? 'w-9 h-9 shrink-0'}
      fill="none"
      aria-hidden="true"
    >
      {code === 'A' && (
        /* Storefront seal: browser frame + terracotta hanko dot */
        <>
          <rect x="4" y="6" width="32" height="28" stroke="#30332D" strokeWidth="1.25" />
          <line x1="4" y1="13" x2="36" y2="13" stroke="#30332D" strokeWidth="1" />
          <rect x="23" y="18" width="8" height="10" fill="#A65D48" />
        </>
      )}
      {code === 'B' && (
        /* Interlocking-frame symbol */
        <>
          <rect x="6" y="6" width="18" height="18" stroke="#30332D" strokeWidth="1.25" />
          <rect x="16" y="16" width="18" height="18" stroke="#A65D48" strokeWidth="1.25" />
        </>
      )}
      {code === 'C' && (
        /* Kinetic circular mark */
        <>
          <circle cx="20" cy="20" r="14" stroke="#30332D" strokeWidth="1.25" />
          <path d="M20 6 A14 14 0 0 1 34 20" stroke="#A65D48" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="3" fill="#A65D48" />
        </>
      )}
      {code === 'D' && (
        /* Typographic ink stamp */
        <>
          <circle cx="20" cy="20" r="15" stroke="#A65D48" strokeWidth="1.25" />
          <path d="M13 28 L20 11 L27 28 M15.5 22.5 H24.5" stroke="#30332D" strokeWidth="1.4" />
        </>
      )}
      {code === 'E' && (
        /* Transformation / bridge symbol */
        <>
          <rect x="5" y="12" width="10" height="16" stroke="#30332D" strokeWidth="1.25" />
          <rect x="25" y="12" width="10" height="16" fill="#30332D" />
          <line x1="15" y1="20" x2="25" y2="20" stroke="#A65D48" strokeWidth="1.75" />
        </>
      )}
      {code === 'F' && (
        /* Modular connection symbol */
        <>
          <rect x="6" y="6" width="10" height="10" fill="#30332D" />
          <rect x="24" y="6" width="10" height="10" stroke="#30332D" strokeWidth="1.25" />
          <rect x="24" y="24" width="10" height="10" fill="#A65D48" />
          <path d="M16 11 H24 M29 16 V24" stroke="#A65D48" strokeWidth="1.25" />
        </>
      )}
    </svg>
  )
}
