import Badge from '../common/Badge.jsx'

export default function RoomStatusBadge({ isOccupied }) {
  return (
    <Badge tone={isOccupied ? 'danger' : 'success'} dot>
      {isOccupied ? 'Occupied' : 'Available'}
    </Badge>
  )
}
