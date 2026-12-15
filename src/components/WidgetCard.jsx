import { Donut, SegmentBar, EmptyGraph } from './Charts'

/**
 * Card for a single widget. Picks a renderer from `widget.type` and falls back
 * to plain text when chart data is missing. The remove button is always visible
 * on touch/small screens and appears on hover or focus on larger screens.
 *
 * @param {Object} props
 * @param {import('../store/useDashboardStore').Widget} props.widget - Widget to render.
 * @param {() => void} props.onRemove - Called when the close button is clicked.
 * @returns {JSX.Element}
 */
export default function WidgetCard({ widget, onRemove }) {
  return (
    <div className="group relative flex min-h-[170px] flex-col rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(16,24,64,0.04)] sm:min-h-[138px] lg:min-h-[138px]">
      <button
        type="button"
        aria-label={`Remove ${widget.name}`}
        onClick={onRemove}
        className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full text-muted opacity-100 transition hover:bg-slate-100 hover:text-ink sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M1 1l8 8M9 1 1 9" />
        </svg>
      </button>
      <h3 className="pr-6 text-[10px] font-semibold">{widget.name}</h3>
      <div className="mt-2 flex-1">
        {widget.type === 'donut' && widget.data ? (
          <Donut data={widget.data} />
        ) : widget.type === 'bar' && widget.data ? (
          <SegmentBar data={widget.data} />
        ) : widget.type === 'empty' ? (
          <EmptyGraph text={widget.text} />
        ) : (
          <p className="whitespace-pre-wrap break-words text-[11px] leading-relaxed text-muted">{widget.text}</p>
        )}
      </div>
    </div>
  )
}
