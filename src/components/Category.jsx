import WidgetCard from './WidgetCard'

/**
 * A titled section containing a responsive grid of widget cards, plus an
 * "Add Widget" placeholder tile (hidden while a search is active).
 *
 * @param {Object} props
 * @param {import('../store/useDashboardStore').Category} props.category - Category being rendered.
 * @param {import('../store/useDashboardStore').Widget[]} props.widgets - Pre-filtered widgets to display.
 * @param {boolean} props.searching - True while a search term is active.
 * @param {(categoryId: string) => void} props.onAdd - Opens the Add Widget drawer for this category.
 * @param {(categoryId: string, widgetId: string) => void} props.onRemove - Hides a widget.
 * @returns {JSX.Element}
 */
export default function Category({ category, widgets, searching, onAdd, onRemove }) {
  return (
    <section className="mt-5 first:mt-0">
      <h2 className="mb-2 text-[11px] font-semibold">{category.name}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {widgets.map((w) => (
          <WidgetCard key={w.id} widget={w} onRemove={() => onRemove(category.id, w.id)} />
        ))}
        {!searching && (
          <div className="flex min-h-[138px] items-center justify-center rounded-2xl bg-white/60 p-4">
            <button
              type="button"
              onClick={() => onAdd(category.id)}
              className="flex items-center gap-1.5 rounded border border-slate-300 bg-white px-4 py-1.5 text-[9px] font-medium text-muted transition hover:border-brand hover:text-brand"
            >
              <span className="text-sm leading-none">+</span> Add Widget
            </button>
          </div>
        )}
        {searching && widgets.length === 0 && (
          <p className="col-span-full text-[10px] text-muted">No widgets match your search.</p>
        )}
      </div>
    </section>
  )
}
