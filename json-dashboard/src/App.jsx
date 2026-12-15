import { useState } from 'react'
import { useDashboardStore } from './store/useDashboardStore'
import Header, { Toolbar } from './components/Header'
import Category from './components/Category'
import AddWidgetDrawer from './components/AddWidgetDrawer'

export default function App() {
  const { categories, title, removeWidget, applyChanges, reset } = useDashboardStore()
  const [search, setSearch] = useState('')
  const [drawer, setDrawer] = useState(null) // null | { categoryId }

  const q = search.trim().toLowerCase()

  return (
    <div className="min-h-screen bg-page">
      <Header search={search} onSearch={setSearch} />
      <main className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <Toolbar title={title} onAdd={() => setDrawer({ categoryId: categories[0].id })} onReset={reset} />
        {categories.map((c) => {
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
        {q && categories.every((c) => !c.widgets.some((w) => w.visible && (w.name + ' ' + (w.text || '')).toLowerCase().includes(q))) && (
          <p className="text-[11px] text-muted">No widgets match “{search}”.</p>
        )}
      </main>
      {drawer && (
        <AddWidgetDrawer
          categories={categories}
          initialCategoryId={drawer.categoryId}
          onClose={() => setDrawer(null)}
          onConfirm={(ids, created) => {
            applyChanges(ids, created)
            setDrawer(null)
          }}
        />
      )}
    </div>
  )
}
