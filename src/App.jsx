import { useState } from 'react'
import { useDashboardStore } from './store/useDashboardStore'
import Header, { Toolbar } from './components/Header'
import Category from './components/Category'
import AddWidgetDrawer from './components/AddWidgetDrawer'

/**
 * Root component. Composes the header, toolbar, category sections and the
 * Add Widget drawer, and owns the UI-only state (search text, drawer visibility).
 * Persistent dashboard data lives in `useDashboardStore`.
 *
 * @returns {JSX.Element}
 */
export default function App() {
  const { categories, title, removeWidget, applyChanges, reset } = useDashboardStore()
  /** Global search text from the header input. */
  const [search, setSearch] = useState('')
  /** `null` when the drawer is closed, otherwise the category tab to open first. @type {null|{categoryId: string}} */
  const [drawer, setDrawer] = useState(null)

  // Normalised once so every widget comparison is case/whitespace-insensitive.
  const q = search.trim().toLowerCase()

  return (
    <div className="min-h-screen bg-page">
      <Header search={search} onSearch={setSearch} />
      <main className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <Toolbar title={title} onAdd={() => setDrawer({ categoryId: categories[0].id })} onReset={reset} />
        {categories.map((c) => {
          // Show only visible widgets; when searching, also match on name + body text.
          const widgets = c.widgets.filter(
            (w) => w.visible && (!q || (w.name + ' ' + (w.text || '')).toLowerCase().includes(q)),
          )
          // While searching, hide categories without matches
          if (q && widgets.length === 0) return null
          return (
            <Category
              key={c.id}
              category={c}
              widgets={widgets}
              searching={!!q}
              onAdd={(id) => setDrawer({ categoryId: id })}
              onRemove={removeWidget}
            />
          )
        })}
        {/* Global empty state: the search matched no widget in any category. */}
        {q && categories.every((c) => !c.widgets.some((w) => w.visible && (w.name + ' ' + (w.text || '')).toLowerCase().includes(q))) && (
          <p className="text-[11px] text-muted">No widgets match “{search}”.</p>
        )}
      </main>
      {drawer && (
        <AddWidgetDrawer
          categories={categories}
          initialCategoryId={drawer.categoryId}
          onClose={() => setDrawer(null)}
          // Persist the drawer's selection to the store, then close it.
          onConfirm={(ids, created) => {
            applyChanges(ids, created)
            setDrawer(null)
          }}
        />
      )}
    </div>
  )
}
