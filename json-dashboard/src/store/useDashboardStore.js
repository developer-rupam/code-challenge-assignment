import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import initialData from '../data/dashboard.json'

const clone = (v) => JSON.parse(JSON.stringify(v))

export const useDashboardStore = create(
  persist(
    (set) => ({
      categories: clone(initialData.categories),
      title: initialData.title,

      // Remove (hide) a widget from its category. Stays in the widget list so it can be re-added.
      removeWidget: (categoryId, widgetId) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id !== categoryId
              ? c
              : { ...c, widgets: c.widgets.map((w) => (w.id === widgetId ? { ...w, visible: false } : w)) },
          ),
        })),

      // Apply drawer changes: `visibleIds` = ids that should be shown, `created` = { categoryId: [widgets] }
      applyChanges: (visibleIds, created) =>
        set((s) => ({
          categories: s.categories.map((c) => ({
            ...c,
            widgets: [...c.widgets, ...(created[c.id] || [])].map((w) => ({
              ...w,
              visible: visibleIds.includes(w.id),
            })),
          })),
        })),

      reset: () => set({ categories: clone(initialData.categories) }),
    }),
    { name: 'cnapp-dashboard-v1' },
  ),
)
