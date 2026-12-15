import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import initialData from '../data/dashboard.json'

/**
 * @typedef {Object} Widget
 * @property {string} id - Unique widget id (seed data or `custom-<timestamp>` for user-created).
 * @property {string} name - Title shown on the card.
 * @property {'donut'|'bar'|'empty'|'text'} type - Determines which renderer WidgetCard uses.
 * @property {string} [text] - Body text (text/empty widgets) and searchable content.
 * @property {Object} [data] - Chart payload for `donut` / `bar` widgets.
 * @property {boolean} visible - Whether the widget is shown on the dashboard.
 */

/**
 * @typedef {Object} Category
 * @property {string} id - Unique category id.
 * @property {string} name - Section heading on the dashboard.
 * @property {string} tab - Short label used for tabs in the Add Widget drawer.
 * @property {Widget[]} widgets - All widgets in the category, visible or hidden.
 */

/**
 * Deep-copies a JSON-serialisable value so the imported seed data is never mutated.
 * @template T
 * @param {T} v - Value to copy.
 * @returns {T} Independent deep copy.
 */
const clone = (v) => JSON.parse(JSON.stringify(v))

/**
 * Global dashboard store (Zustand).
 *
 * State is persisted to localStorage under the key `cnapp-dashboard-v1`, so the
 * user's layout survives page reloads. Bump the key's version suffix if the
 * persisted shape changes incompatibly.
 */
export const useDashboardStore = create(
  persist(
    (set) => ({
      /** @type {Category[]} */
      categories: clone(initialData.categories),
      /** @type {string} Dashboard title shown in the toolbar. */
      title: initialData.title,

      /**
       * Hides a widget on the dashboard. The widget stays in its category's list
       * (with `visible: false`) so it can be re-added from the drawer.
       * @param {string} categoryId - Category that owns the widget.
       * @param {string} widgetId - Widget to hide.
       */
      removeWidget: (categoryId, widgetId) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id !== categoryId
              ? c
              : { ...c, widgets: c.widgets.map((w) => (w.id === widgetId ? { ...w, visible: false } : w)) },
          ),
        })),

      /**
       * Commits the Add Widget drawer: appends newly created widgets to their
       * categories, then sets every widget's visibility from `visibleIds`.
       * @param {string[]} visibleIds - Ids of all widgets that should be visible.
       * @param {Object<string, Widget[]>} created - New widgets keyed by category id.
       */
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

      /** Restores the categories (and their widgets) to the original seed data. */
      reset: () => set({ categories: clone(initialData.categories) }),
    }),
    { name: 'cnapp-dashboard-v1' },
  ),
)
