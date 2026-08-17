import Modal from '../common/Modal.jsx'
import BookingForm from './BookingForm.jsx'

export default function BookingModal({ isOpen, onClose, rooms, defaultDate, onSubmit, isSubmitting }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Booking">
      <BookingForm
        rooms={rooms}
        defaultDate={defaultDate}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
      />
    </Modal>
  )
}
