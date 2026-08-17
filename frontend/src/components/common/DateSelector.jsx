import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { dateKeyToDate, toDateKey, formatFriendlyDate, isTodayKey, todayKey } from '../../utils/dateTime.js'

export default function DateSelector({ dateKey, onChange }) {
  function shiftDay(delta) {
    const next = dateKeyToDate(dateKey)
    next.setDate(next.getDate() + delta)
    onChange(toDateKey(next))
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1 rounded-xl border border-line bg-white p-1 shadow-sm">
        <button
          type="button"
          onClick={() => shiftDay(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
          aria-label="Previous day"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <label className="relative flex items-center">
          <span className="sr-only">Selected date</span>
          <CalendarDays className="pointer-events-none absolute left-3 h-4 w-4 text-brand-500" aria-hidden="true" />
          <input
            type="date"
            value={dateKey}
            onChange={(e) => e.target.value && onChange(e.target.value)}
            className="w-[190px] cursor-pointer appearance-none rounded-lg bg-transparent py-1.5 pl-9 pr-2 text-sm font-semibold text-ink outline-none [color-scheme:light]"
          />
        </label>

        <button
          type="button"
          onClick={() => shiftDay(1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
          aria-label="Next day"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {!isTodayKey(dateKey) && (
        <button
          type="button"
          onClick={() => onChange(todayKey())}
          className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-50"
        >
          Today
        </button>
      )}

      <span className="hidden text-sm text-ink-faint sm:inline">{formatFriendlyDate(dateKey)}</span>
    </div>
  )
}
