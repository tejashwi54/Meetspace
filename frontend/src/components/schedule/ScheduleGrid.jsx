import { useMemo } from 'react'
import { getRoomTheme } from '../../utils/roomTheme.js'
import { formatTime12h, isTodayKey, nowMinutes } from '../../utils/dateTime.js'

const START_HOUR = 8
const END_HOUR = 20
const HOUR_HEIGHT = 56 // px per hour

function bookingStyle(booking) {
  const [sh, sm] = booking.startTime.split(':').map(Number)
  const [eh, em] = booking.endTime.split(':').map(Number)
  const startOffset = (sh - START_HOUR) * 60 + sm
  const duration = (eh * 60 + em) - (sh * 60 + sm)
  const top = (startOffset / 60) * HOUR_HEIGHT
  const height = Math.max((duration / 60) * HOUR_HEIGHT, 30)
  return { top, height }
}

export default function ScheduleGrid({ rooms, bookings, dateKey }) {
  const hours = useMemo(
    () => Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i),
    []
  )

  const bookingsByRoom = useMemo(() => {
    const map = {}
    rooms.forEach((room) => {
      map[room.id] = bookings.filter((b) => b.roomId === room.id)
    })
    return map
  }, [rooms, bookings])

  const showNowLine = isTodayKey(dateKey)
  const nowTop = showNowLine
    ? Math.min(
        Math.max(((nowMinutes() - START_HOUR * 60) / 60) * HOUR_HEIGHT, 0),
        (END_HOUR - START_HOUR) * HOUR_HEIGHT
      )
    : null

  const gridHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <div className="min-w-[560px]">
        {/* Room header row */}
        <div className="grid grid-cols-[60px_repeat(3,1fr)] gap-2 pb-2 sm:grid-cols-[72px_repeat(3,1fr)]">
          <div />
          {rooms.map((room, i) => {
            const theme = getRoomTheme(room, i)
            return (
              <div key={room.id} className="flex items-center gap-2 px-1">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: theme.accent }}
                  aria-hidden="true"
                />
                <span className="truncate text-sm font-bold text-ink">{room.name}</span>
              </div>
            )
          })}
        </div>

        {/* Timeline body */}
        <div className="relative grid grid-cols-[60px_repeat(3,1fr)] gap-2 sm:grid-cols-[72px_repeat(3,1fr)]">
          {/* Hour labels */}
          <div className="relative" style={{ height: gridHeight }}>
            {hours.map((h, i) => (
              <div
                key={h}
                className="absolute right-2 -translate-y-1/2 text-xs font-medium text-ink-faint"
                style={{ top: i * HOUR_HEIGHT }}
              >
                {formatTime12h(`${String(h).padStart(2, '0')}:00`).replace(':00', '')}
              </div>
            ))}
          </div>

          {/* Room columns */}
          {rooms.map((room, roomIndex) => {
            const theme = getRoomTheme(room, roomIndex)
            return (
              <div
                key={room.id}
                className="relative rounded-xl bg-white"
                style={{ height: gridHeight }}
              >
                {/* Hour grid lines */}
                {hours.map((h, i) => (
                  <div
                    key={h}
                    className="absolute left-0 right-0 border-t border-line"
                    style={{ top: i * HOUR_HEIGHT }}
                  />
                ))}

                {/* Bookings */}
                {bookingsByRoom[room.id]?.map((booking) => {
                  const { top, height } = bookingStyle(booking)
                  return (
                    <div
                      key={booking.id}
                      className="absolute left-1 right-1 overflow-hidden rounded-lg border-l-4 px-2 py-1 shadow-sm transition-shadow hover:shadow-md"
                      style={{
                        top,
                        height,
                        backgroundColor: theme.soft,
                        borderLeftColor: theme.accent,
                      }}
                      title={`${booking.title || 'Booked'} · ${formatTime12h(booking.startTime)} – ${formatTime12h(booking.endTime)}`}
                    >
                      <p className="truncate text-xs font-bold" style={{ color: theme.accent }}>
                        {booking.title || 'Booked'}
                      </p>
                      <p className="truncate text-[11px] font-medium text-ink-soft">
                        {formatTime12h(booking.startTime)}–{formatTime12h(booking.endTime)}
                      </p>
                    </div>
                  )
                })}
              </div>
            )
          })}

          {/* "Now" line spanning all room columns */}
          {showNowLine && (
            <div
              className="pointer-events-none absolute left-[60px] right-0 z-10 flex items-center sm:left-[72px]"
              style={{ top: nowTop }}
            >
              <span className="h-2 w-2 rounded-full bg-danger" aria-hidden="true" />
              <span className="h-px flex-1 bg-danger/60" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
