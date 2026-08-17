import { DoorOpen, Clock } from 'lucide-react'
import RoomStatusBadge from './RoomStatusBadge.jsx'
import { getRoomTheme } from '../../utils/roomTheme.js'
import { formatTime12h } from '../../utils/dateTime.js'

export default function RoomCard({ room, index, currentBooking }) {
  const theme = getRoomTheme(room, index)
  const isOccupied = Boolean(currentBooking)

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
      style={{ '--room-accent': theme.accent }}
    >
      <span
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: 'var(--room-accent)' }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-base font-bold text-ink">{room.name}</p>
          <p className="text-xs font-medium text-ink-faint">Meeting Room</p>
        </div>
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: theme.soft, color: theme.accent }}
        >
          <DoorOpen className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-4">
        <RoomStatusBadge isOccupied={isOccupied} />
      </div>

      <div className="mt-4 min-h-[2.5rem] border-t border-line pt-3">
        {isOccupied ? (
          <div className="flex items-start gap-2 text-sm">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
            <div>
              <p className="font-semibold text-ink">{currentBooking.title || 'Booked'}</p>
              <p className="text-xs text-ink-faint">
                {formatTime12h(currentBooking.startTime)} — {formatTime12h(currentBooking.endTime)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-ink-faint">Free for the rest of the day</p>
        )}
      </div>
    </div>
  )
}
