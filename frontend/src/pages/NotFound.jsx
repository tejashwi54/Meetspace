import { Link } from 'react-router-dom'
import { CalendarX } from 'lucide-react'
import Button from '../components/common/Button.jsx'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <CalendarX className="h-7 w-7" aria-hidden="true" />
      </div>
      <div>
        <h1 className="font-display text-xl font-bold text-ink">Page not found</h1>
        <p className="mt-1 text-sm text-ink-faint">The page you're looking for doesn't exist.</p>
      </div>
      <Button as={Link} to="/">
        Back to Dashboard
      </Button>
    </div>
  )
}
