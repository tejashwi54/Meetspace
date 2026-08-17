import { CalendarRange, Plus } from 'lucide-react'
import Button from '../common/Button.jsx'

export default function Header({ onNewBooking }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-accent text-white shadow-sm">
            <CalendarRange className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight text-ink">MeetSpace</p>
            <p className="text-xs font-medium text-ink-faint">Meeting Room Management</p>
          </div>
        </div>

        <Button icon={Plus} onClick={onNewBooking} className="shrink-0">
          <span className="hidden sm:inline">New Booking</span>
          <span className="sm:hidden">Book</span>
        </Button>
      </div>
    </header>
  )
}
