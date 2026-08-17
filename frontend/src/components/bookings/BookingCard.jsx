import { Clock, X } from 'lucide-react'
import Badge from '../common/Badge.jsx'
import { getRoomTheme } from '../../utils/roomTheme.js'
import { formatTime12h, formatShortDate } from '../../utils/dateTime.js'

export default function BookingCard({ booking, room, roomIndex, dateKey, onCancel }) {
  const theme = getRoomTheme(room, roomIndex)

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
      <span
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: theme.accent }}
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: theme.accent }}>
            {room?.name || 'Room'}
          </p>
          <p className="mt-0.5 font-display text-base font-bold text-ink">
            {booking.title || 'Team Meeting'}
          </p>
        </div>
        <Badge tone="success" dot>
          Confirmed
        </Badge>
      </div>

      <div className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
        <Clock className="h-3.5 w-3.5 text-ink-faint" aria-hidden="true" />
        <span className="font-semibold text-ink">
          {formatTime12h(booking.startTime)} — {formatTime12h(booking.endTime)}
        </span>
        <span className="text-ink-faint">· {formatShortDate(dateKey)}</span>
      </div>

      <button
        type="button"
        onClick={() => onCancel(booking)}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-danger transition-colors hover:bg-danger-soft"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
        Cancel Booking
      </button>
    </div>
  )
}
