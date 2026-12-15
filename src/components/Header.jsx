import { useState } from 'react'

/** Time-range options offered by the toolbar dropdown. The first entry is the default. */
const RANGES = ['Last 2 days', 'Last 7 days', 'Last 30 days', 'Last 90 days']

/**
 * Top bar with breadcrumb, global search input and (decorative) user area.
 * Search state is lifted to the parent so it can filter the dashboard.
 *
 * @param {Object} props
 * @param {string} props.search - Current search text (controlled input).
 * @param {(value: string) => void} props.onSearch - Called on every keystroke.
 * @returns {JSX.Element}
 */
export default function Header({ search, onSearch }) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 bg-white px-4 py-2.5 sm:px-6">
      <nav className="text-[8px] text-muted">
        Home <span className="mx-1">&gt;</span> <span className="font-semibold text-brand">Dashboard V2</span>
      </nav>
      <div className="order-last w-full sm:order-none sm:mx-auto sm:w-[34%] sm:min-w-[220px]">
        <label className="flex items-center gap-2 rounded border border-blue-200 bg-blue-50/50 px-2.5 py-1.5">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#6b7185" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="7" cy="7" r="5" />
            <path d="m11 11 3.5 3.5" />
          </svg>
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search anything..."
            className="w-full bg-transparent text-[9px] outline-none placeholder:text-muted"
          />
        </label>
      </div>
      <div className="ml-auto flex items-center gap-3 sm:ml-0">
        <span className="hidden h-2.5 w-16 rounded bg-slate-200 sm:block" />
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#6b7185" strokeWidth="1.4" strokeLinecap="round">
          <path d="M8 2a4 4 0 0 0-4 4v3l-1.5 2.5h11L12 9V6a4 4 0 0 0-4-4ZM6.5 13.5a1.5 1.5 0 0 0 3 0" />
        </svg>
        <span className="h-5 w-5 rounded-full bg-slate-300" />
        <span className="hidden h-2.5 w-12 rounded bg-slate-200 sm:block" />
      </div>
    </header>
  )
}

/**
 * Dashboard toolbar: page title plus actions (add widget, refresh, overflow
 * menu with reset, and a time-range selector). Refresh and range are UI-only
 * for now; the range does not yet filter any data.
 *
 * @param {Object} props
 * @param {string} props.title - Dashboard title.
 * @param {() => void} props.onAdd - Opens the Add Widget drawer.
 * @param {() => void} props.onReset - Restores the default dashboard.
 * @returns {JSX.Element}
 */
export function Toolbar({ title, onAdd, onReset }) {
  const [range, setRange] = useState(RANGES[0])
  const [rangeOpen, setRangeOpen] = useState(false) // time-range dropdown open?
  const [menuOpen, setMenuOpen] = useState(false) // overflow ("More") menu open?
  const [spin, setSpin] = useState(false) // true briefly after Refresh is clicked
  // Shared classes for the square icon buttons.
  const btn = 'flex h-7 items-center justify-center rounded border border-slate-300 bg-white text-muted hover:border-brand'

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-[12px] font-semibold">{title}</h1>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onAdd} className={`${btn} gap-2 px-3 text-[9px]`}>
          Add Widget <span className="text-sm leading-none">+</span>
        </button>
        <button
          type="button"
          aria-label="Refresh"
          // Visual feedback only: spin the icon for 600ms.
          onClick={() => {
            setSpin(true)
            setTimeout(() => setSpin(false), 600)
          }}
          className={`${btn} w-7`}
        >
          <svg className={spin ? 'animate-spin' : ''} width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2v3h-3" />
          </svg>
        </button>
        <div className="relative">
          <button type="button" aria-label="More" onClick={() => setMenuOpen((o) => !o)} className={`${btn} w-7`}>
            <svg width="3" height="11" viewBox="0 0 3 11" fill="currentColor">
              <circle cx="1.5" cy="1.5" r="1.2" />
              <circle cx="1.5" cy="5.5" r="1.2" />
              <circle cx="1.5" cy="9.5" r="1.2" />
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 z-20 mt-1 w-40 rounded border border-slate-200 bg-white py-1 shadow-lg">
              <button
                type="button"
                className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-slate-50"
                onClick={() => {
                  onReset()
                  setMenuOpen(false)
                }}
              >
                Reset dashboard
              </button>
            </div>
          )}
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setRangeOpen((o) => !o)}
            className="flex h-7 items-center gap-2 rounded border border-brand bg-white px-2 text-[9px] font-semibold text-brand"
          >
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand">
              <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round">
                <path d="M5 2.5V5l1.8 1" />
              </svg>
            </span>
            {range}
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="m2 3.5 3 3 3-3" />
            </svg>
          </button>
          {rangeOpen && (
            <ul className="absolute right-0 z-20 mt-1 w-full min-w-[130px] rounded border border-slate-200 bg-white py-1 shadow-lg">
              {RANGES.map((r) => (
                <li key={r}>
                  <button
                    type="button"
                    className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-slate-50"
                    onClick={() => {
                      setRange(r)
                      setRangeOpen(false)
                    }}
                  >
                    {r}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
