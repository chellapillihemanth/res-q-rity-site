/* Certification seals shown in the footer.
   ISO does not allow certified companies to use the ISO logo itself, so these are our own seals.
   When the certification body's mark is available (from the certificate), set `image` on a cert to show it instead. */
export const certifications = [
  { id: 'iso-27001', standard: '27001', scope: 'Information security', image: null },
  { id: 'iso-9001', standard: '9001', scope: 'Quality management', image: null },
]

function Seal({ standard, scope }) {
  const arcId = `arc-${standard}`
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 shrink-0 md:h-24 md:w-24" role="img" aria-label={`ISO ${standard} certified, ${scope}`}>
      <defs>
        <path id={arcId} d="M 22 60 A 38 38 0 0 1 98 60" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#0a1830" stroke="#5fd8f0" strokeWidth="2" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="rgb(143 179 255 / 0.35)" strokeWidth="1" strokeDasharray="2 3" />
      <text fill="#a6b3c6" fontSize="7.5" letterSpacing="1.6" fontFamily="IBM Plex Mono, monospace">
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">{scope.toUpperCase()}</textPath>
      </text>
      <text x="60" y="61" textAnchor="middle" fill="#e8eef7" fontSize="11" letterSpacing="2" fontFamily="IBM Plex Mono, monospace">ISO</text>
      <text x="60" y="82" textAnchor="middle" fill="#e8eef7" fontSize="21" fontWeight="700" fontFamily="Archivo, sans-serif">{standard}</text>
      <rect x="33" y="89" width="54" height="12" rx="6" fill="#5fd8f0" />
      <text x="60" y="97.6" textAnchor="middle" fill="#070e1b" fontSize="6.8" fontWeight="700" letterSpacing="1.4" fontFamily="IBM Plex Mono, monospace">CERTIFIED</text>
    </svg>
  )
}

export default function CertBadges({ className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-5 ${className}`}>
      {certifications.map((c) => (
        <li key={c.id} className="flex items-center gap-3">
          {c.image ? (
            <img src={c.image} alt={`ISO ${c.standard} certification mark`} className="h-20 w-auto md:h-24" loading="lazy" />
          ) : (
            <Seal standard={c.standard} scope={c.scope} />
          )}
        </li>
      ))}
    </ul>
  )
}
