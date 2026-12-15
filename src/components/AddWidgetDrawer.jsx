import { useMemo, useState } from 'react'

/**
 * Slide-over panel for choosing which widgets appear on the dashboard.
 *
 * Selections are held in local state and only committed when the user clicks
 * Confirm, so Cancel / backdrop click discards all changes. Users can also
 * create new text widgets, which are staged in `created` until confirmed.
 *
 * @param {Object} props
 * @param {import('../store/useDashboardStore').Category[]} props.categories - All categories and widgets.
 * @param {string} [props.initialCategoryId] - Tab to open first; defaults to the first category.
 * @param {() => void} props.onClose - Dismiss without saving.
 * @param {(visibleIds: string[], created: Object<string, import('../store/useDashboardStore').Widget[]>) => void} props.onConfirm
 *   Commit the selection: ids of widgets to show, and newly created widgets keyed by category id.
 * @returns {JSX.Element}
 */
export default function AddWidgetDrawer({ categories, initialCategoryId, onClose, onConfirm }) {
  const [activeTab, setActiveTab] = useState(initialCategoryId || categories[0].id)
  /** Ids of widgets currently ticked; starts as the widgets already visible. */
  const [checked, setChecked] = useState(() =>
    categories.flatMap((c) => c.widgets.filter((w) => w.visible).map((w) => w.id)),
  )
  /** Widgets created in this session, keyed by category id. Not saved until Confirm. */
  const [created, setCreated] = useState({})
  const [query, setQuery] = useState('')
  // Form fields for the "create new widget" form.
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const q = query.trim().toLowerCase()
  // Existing widgets merged with the ones staged in this session.
  const allWidgets = useMemo(
    () => categories.map((c) => ({ ...c, widgets: [...c.widgets, ...(created[c.id] || [])] })),
    [categories, created],
  )

  // With a search term we search across every category; otherwise show the active tab.
  const list = q
    ? allWidgets.flatMap((c) =>
        c.widgets
          .filter((w) => (w.name + ' ' + (w.text || '')).toLowerCase().includes(q))
          .map((w) => ({ ...w, cat: c.tab })),
      )
    : (allWidgets.find((c) => c.id === activeTab)?.widgets || []).map((w) => ({ ...w }))

  /** Ticks or unticks a widget by id. */
  const toggle = (id) => setChecked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  /**
   * Stages a new text widget in the active category, pre-ticks it, and clears the form.
   * Requires a non-empty name; the body falls back to placeholder text.
   * @param {import('react').FormEvent} e
   */
  const addNew = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const id = `custom-${Date.now()}` // timestamp keeps ids unique within a session
    const widget = { id, name: name.trim(), type: 'text', text: text.trim() || 'Random text', visible: true }
    setCreated((p) => ({ ...p, [activeTab]: [...(p[activeTab] || []), widget] }))
    setChecked((p) => [...p, id])
    setName('')
    setText('')
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside className="relative flex h-full w-full flex-col bg-white shadow-xl sm:w-[48%] sm:min-w-[420px] sm:max-w-[560px]">
        <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
          <h2 className="text-[11px] font-medium">Add Widget</h2>
          <button type="button" aria-label="Close" onClick={onClose}>
            <svg width="11" height="11" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M1 1l8 8M9 1 1 9" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-3">
          <p className="text-[10px]">Personalise your dashboard by adding the following widget</p>

          <div className="mt-2 flex items-center gap-2 rounded border border-slate-200 px-2 py-1.5">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#6b7185" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="7" cy="7" r="5" />
              <path d="m11 11 3.5 3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all widgets..."
              className="w-full text-[10px] outline-none placeholder:text-muted"
            />
          </div>

          <div role="tablist" className="mt-3 flex gap-5 overflow-x-auto border-b border-slate-100">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                type="button"
                aria-selected={activeTab === c.id && !q}
                onClick={() => {
                  setActiveTab(c.id)
                  setQuery('')
                }}
                className={`-mb-px whitespace-nowrap border-b-2 px-1 pb-2 text-[10px] font-medium ${
                  activeTab === c.id && !q ? 'border-brand text-brand' : 'border-transparent text-muted'
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>

          <ul className="mt-3 space-y-2">
            {list.map((w) => (
              <li key={w.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded border border-slate-200 px-3 py-2.5 text-[10px]">
                  <input
                    type="checkbox"
                    checked={checked.includes(w.id)}
                    onChange={() => toggle(w.id)}
                    className="h-3.5 w-3.5 accent-brand"
                  />
                  <span className="flex-1">{w.name}</span>
                  {w.cat && <span className="text-[8px] text-muted">{w.cat}</span>}
                </label>
              </li>
            ))}
            {list.length === 0 && <li className="text-[10px] text-muted">No widgets found.</li>}
          </ul>

          {!q && (
            <form onSubmit={addNew} className="mt-5 space-y-2 rounded border border-dashed border-slate-300 p-3">
              <p className="text-[10px] font-semibold">Create a new widget in this category</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Widget name"
                className="w-full rounded border border-slate-200 px-2 py-1.5 text-[10px] outline-none focus:border-brand"
              />
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Widget text"
                rows={2}
                className="w-full resize-none rounded border border-slate-200 px-2 py-1.5 text-[10px] outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={!name.trim()}
                className="rounded border border-brand px-3 py-1 text-[10px] font-medium text-brand disabled:opacity-40"
              >
                + Add to list
              </button>
            </form>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 p-3">
          <button type="button" onClick={onClose} className="rounded border border-navy px-5 py-1.5 text-[10px] font-medium">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(checked, created)}
            className="rounded bg-navy px-5 py-1.5 text-[10px] font-medium text-white"
          >
            Confirm
          </button>
        </div>
      </aside>
    </div>
  )
}
