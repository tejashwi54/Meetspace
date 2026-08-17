import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import Button from '../common/Button.jsx'
import { getRoomTheme } from '../../utils/roomTheme.js'
import { validateBookingForm, isFormValid } from '../../utils/validateBooking.js'
import { todayKey } from '../../utils/dateTime.js'

const ANY_ROOM = 'any'

export default function BookingForm({ rooms, defaultDate, onSubmit, isSubmitting }) {
  const [form, setForm] = useState({
    date: defaultDate || todayKey(),
    startTime: '',
    endTime: '',
    roomId: ANY_ROOM,
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function updateField(field, value) {
    const next = { ...form, [field]: value }
    setForm(next)
    if (touched[field] || Object.keys(errors).length) {
      setErrors(validateBookingForm(next))
    }
  }

  function markTouched(field) {
    setTouched((t) => ({ ...t, [field]: true }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validateBookingForm(form)
    setErrors(validationErrors)
    setTouched({ date: true, startTime: true, endTime: true })
    if (!isFormValid(validationErrors)) return

    await onSubmit({
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      roomId: form.roomId === ANY_ROOM ? null : Number(form.roomId),
    })
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-brand-500 focus:ring-4 focus:ring-brand-100 ${
      errors[field] && touched[field] ? 'border-danger' : 'border-line'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="booking-date" className="mb-1.5 block text-sm font-semibold text-ink">
          Date
        </label>
        <input
          id="booking-date"
          type="date"
          value={form.date}
          min={todayKey()}
          onChange={(e) => updateField('date', e.target.value)}
          onBlur={() => markTouched('date')}
          className={inputClass('date')}
          required
        />
        {errors.date && touched.date && (
          <p className="mt-1.5 text-xs font-medium text-danger">{errors.date}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="booking-start" className="mb-1.5 block text-sm font-semibold text-ink">
            Start Time
          </label>
          <input
            id="booking-start"
            type="time"
            value={form.startTime}
            onChange={(e) => updateField('startTime', e.target.value)}
            onBlur={() => markTouched('startTime')}
            className={inputClass('startTime')}
            required
          />
          {errors.startTime && touched.startTime && (
            <p className="mt-1.5 text-xs font-medium text-danger">{errors.startTime}</p>
          )}
        </div>
        <div>
          <label htmlFor="booking-end" className="mb-1.5 block text-sm font-semibold text-ink">
            End Time
          </label>
          <input
            id="booking-end"
            type="time"
            value={form.endTime}
            onChange={(e) => updateField('endTime', e.target.value)}
            onBlur={() => markTouched('endTime')}
            className={inputClass('endTime')}
            required
          />
          {errors.endTime && touched.endTime && (
            <p className="mt-1.5 text-xs font-medium text-danger">{errors.endTime}</p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 block text-sm font-semibold text-ink">Meeting Room</legend>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => updateField('roomId', ANY_ROOM)}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
              form.roomId === ANY_ROOM
                ? 'border-brand-500 bg-brand-50 text-brand-700 ring-4 ring-brand-100'
                : 'border-line text-ink-soft hover:border-brand-200'
            }`}
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            Any Available Room
          </button>

          {rooms.map((room, i) => {
            const theme = getRoomTheme(room, i)
            const selected = form.roomId === String(room.id)
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => updateField('roomId', String(room.id))}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                  selected ? 'ring-4' : 'border-line text-ink-soft hover:border-brand-200'
                }`}
                style={
                  selected
                    ? { borderColor: theme.accent, backgroundColor: theme.soft, color: theme.accent, '--tw-ring-color': theme.soft }
                    : undefined
                }
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: theme.accent }}
                  aria-hidden="true"
                />
                {room.name}
              </button>
            )
          })}
        </div>
      </fieldset>

      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        loadingText="Creating Booking..."
        className="w-full"
      >
        Book Meeting Room
      </Button>
    </form>
  )
}
