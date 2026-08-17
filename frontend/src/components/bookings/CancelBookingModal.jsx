import { AlertTriangle } from 'lucide-react'
import Modal from '../common/Modal.jsx'
import Button from '../common/Button.jsx'
import { formatTime12h } from '../../utils/dateTime.js'

export default function CancelBookingModal({ isOpen, onClose, booking, roomName, isCancelling, onConfirm }) {
  if (!booking) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cancel this booking?" maxWidth="max-w-sm">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ink">{roomName}</p>
          <p className="text-sm text-ink-soft">
            {formatTime12h(booking.startTime)} — {formatTime12h(booking.endTime)}
          </p>
          <p className="mt-2 text-sm text-ink-faint">This action cannot be undone.</p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Keep Booking
        </Button>
        <Button
          variant="danger"
          onClick={onConfirm}
          isLoading={isCancelling}
          loadingText="Cancelling..."
          className="flex-1"
        >
          Cancel Booking
        </Button>
      </div>
    </Modal>
  )
}
