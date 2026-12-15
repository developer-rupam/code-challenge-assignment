const fmt = (n) => n.toLocaleString('en-US')

export function Donut({ data }) {
  const { total, segments } = data
  const sum = segments.reduce((a, s) => a + s.value, 0)
  const r = 42
  const c = 2 * Math.PI * r
  const offsets = segments.map((_, i) => segments.slice(0, i).reduce((a, x) => a + (x.value / sum) * c, 0))
  return (
    <div className="flex h-full flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-start sm:pl-2">
      <div className="relative h-[92px] w-[92px] shrink-0 sm:h-[96px] sm:w-[96px]">
        <svg viewBox="0 0 100 100" className="-rotate-90">
          {segments.map((s, i) => {
            const len = (s.value / sum) * c
            return (
              <circle
                key={s.label}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="15"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offsets[i]}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
          <span className="text-[11px] font-semibold">{fmt(total)}</span>
          <span className="text-[8px] text-ink">Total</span>
        </div>
      </div>
      <ul className="space-y-1.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2 text-[9px] text-ink">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            {s.label} ({fmt(s.value)})
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SegmentBar({ data }) {
  const { total, totalLabel, segments } = data
  const sum = segments.reduce((a, s) => a + s.value, 0)
  return (
    <div>
      <p className="mb-1.5 text-[11px]">
        <span className="font-semibold">{fmt(total)}</span>{' '}
        <span className="text-[9px] text-ink">{totalLabel}</span>
      </p>
      <div className="flex h-2 w-full gap-px overflow-hidden rounded-full">
        {segments.map((s) => (
          <div key={s.label} style={{ width: `${(s.value / sum) * 100}%`, background: s.color }} />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5 text-[9px]">
            <span className="h-2 w-2 rounded-[2px]" style={{ background: s.color }} />
            {s.label} ({fmt(s.value)})
          </li>
        ))}
      </ul>
    </div>
  )
}

export function EmptyGraph({ text }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
      <svg width="38" height="34" viewBox="0 0 38 34" fill="none" stroke="#c4c9d6" strokeWidth="1.5">
        <rect x="3" y="20" width="5" height="12" rx="1" />
        <rect x="11" y="15" width="5" height="17" rx="1" />
        <rect x="19" y="18" width="5" height="14" rx="1" />
        <rect x="27" y="10" width="5" height="22" rx="1" />
        <path d="M3 14 14 8l8 4 13-9" strokeLinecap="round" />
        <path d="M30 3h5v5" strokeLinecap="round" />
      </svg>
      <span className="text-[9px] text-ink">{text}</span>
    </div>
  )
}
