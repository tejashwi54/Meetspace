import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { CalendarCheck, ListChecks } from 'lucide-react'

import Header from '../components/layout/Header.jsx'
import DateSelector from '../components/common/DateSelector.jsx'
import RoomCard from '../components/rooms/RoomCard.jsx'
import ScheduleGrid from '../components/schedule/ScheduleGrid.jsx'
import BookingCard from '../components/bookings/BookingCard.jsx'
import BookingModal from '../components/bookings/BookingModal.jsx'
import CancelBookingModal from '../components/bookings/CancelBookingModal.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ErrorState from '../components/common/ErrorState.jsx'
import { RoomCardSkeleton, ScheduleSkeleton, BookingCardSkeleton } from '../components/common/LoadingState.jsx'
import Button from '../components/common/Button.jsx'

import { useRooms } from '../hooks/useRooms.js'
import { useBookings } from '../hooks/useBookings.js'
import { createBooking, cancelBooking } from '../services/bookingService.js'
import { todayKey, isTodayKey, timeToMinutes, nowMinutes } from '../utils/dateTime.js'

export default function Dashboard() {
  const [dateKey, setDateKey] = useState(todayKey())
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cancelTarget, setCancelTarget] = useState(null)
  const [isCancelling, setIsCancelling] = useState(false)

  const { rooms, isLoading: roomsLoading, error: roomsError, refetch: refetchRooms } = useRooms()
  const {
    bookings,
    isLoading: bookingsLoading,
    error: bookingsError,
    refetch: refetchBookings,
  } = useBookings(dateKey)

  const hasError = roomsError || bookingsError

  const currentBookingByRoom = useMemo(() => {
    const map = {}
    if (!isTodayKey(dateKey)) return map
    const nowMin = nowMinutes()
    bookings.forEach((b) => {
      if (timeToMinutes(b.startTime) <= nowMin && nowMin < timeToMinutes(b.endTime)) {
        map[b.roomId] = b
      }
    })
    return map
  }, [bookings, dateKey])

  const sortedBookings = useMemo(
    () => [...bookings].sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)),
    [bookings]
  )

  function roomById(roomId) {
    return rooms.find((r) => r.id === roomId)
  }
  function roomIndex(roomId) {
    return rooms.findIndex((r) => r.id === roomId)
  }

  function retryAll() {
    refetchRooms()
    refetchBookings()
  }

  async function handleCreateBooking(payload) {
    setIsSubmitting(true)
    try {
      const created = await createBooking(payload)
      const assignedRoom = roomById(created.roomId)
      if (payload.roomId === null && assignedRoom) {
        toast.success(`Booking confirmed — ${assignedRoom.name} has been assigned.`)
      } else {
        toast.success('Booking created successfully.')
      }
      setIsBookingOpen(false)
      if (payload.date === dateKey) {
        refetchBookings()
      } else {
        setDateKey(payload.date)
      }
    } catch (err) {
      toast.error(err.message || 'Unable to create booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleConfirmCancel() {
    if (!cancelTarget) return
    setIsCancelling(true)
    try {
      await cancelBooking(cancelTarget.id)
      toast.success('Booking cancelled successfully.')
      setCancelTarget(null)
      refetchBookings()
    } catch (err) {
      toast.error(err.message || 'Unable to cancel booking. Please try again.')
    } finally {
      setIsCancelling(false)
    }
  }

  return (
    <div className="min-h-screen bg-canvas pb-16">
      <Header onNewBooking={() => setIsBookingOpen(true)} />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">Dashboard</h1>
            <p className="mt-0.5 text-sm text-ink-faint">Check room availability and manage bookings.</p>
          </div>
          <DateSelector dateKey={dateKey} onChange={setDateKey} />
        </div>

        {hasError ? (
          <ErrorState
            title="Unable to load the dashboard"
            message={(roomsError || bookingsError)?.message}
            onRetry={retryAll}
          />
        ) : (
          <>
            {/* Room summary cards */}
            <section aria-labelledby="rooms-heading">
              <h2 id="rooms-heading" className="mb-3 font-display text-base font-bold text-ink">
                Rooms
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {roomsLoading
                  ? Array.from({ length: 3 }).map((_, i) => <RoomCardSkeleton key={i} />)
                  : rooms.map((room, i) => (
                      <RoomCard
                        key={room.id}
                        room={room}
                        index={i}
                        currentBooking={currentBookingByRoom[room.id]}
                      />
                    ))}
              </div>
            </section>

            {/* Schedule / availability timeline */}
            <section aria-labelledby="schedule-heading">
              <div className="mb-3 flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <h2 id="schedule-heading" className="font-display text-base font-bold text-ink">
                  Schedule
                </h2>
              </div>
              <div className="rounded-2xl border border-line bg-white/60 p-4 shadow-card sm:p-5">
                {bookingsLoading ? (
                  <ScheduleSkeleton />
                ) : rooms.length > 0 ? (
                  <ScheduleGrid rooms={rooms} bookings={bookings} dateKey={dateKey} />
                ) : null}
              </div>
            </section>

            {/* Bookings list */}
            <section aria-labelledby="bookings-heading">
              <div className="mb-3 flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <h2 id="bookings-heading" className="font-display text-base font-bold text-ink">
                  Bookings
                </h2>
              </div>

              {bookingsLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <BookingCardSkeleton key={i} />
                  ))}
                </div>
              ) : sortedBookings.length === 0 ? (
                <EmptyState
                  icon={CalendarCheck}
                  title="No bookings for this date"
                  description="All meeting rooms are currently available."
                  action={<Button onClick={() => setIsBookingOpen(true)}>Create Booking</Button>}
                />
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedBookings.map((booking) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      room={roomById(booking.roomId)}
                      roomIndex={roomIndex(booking.roomId)}
                      dateKey={dateKey}
                      onCancel={setCancelTarget}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        rooms={rooms}
        defaultDate={dateKey}
        onSubmit={handleCreateBooking}
        isSubmitting={isSubmitting}
      />

      <CancelBookingModal
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        booking={cancelTarget}
        roomName={cancelTarget ? roomById(cancelTarget.roomId)?.name : ''}
        isCancelling={isCancelling}
        onConfirm={handleConfirmCancel}
      />
    </div>
  )
}
