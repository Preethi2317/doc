import { Star } from 'lucide-react'

export default function Stars({
  rating,
  size = 16,
  showValue = false,
}: {
  rating?: number
  size?: number
  showValue?: boolean
}) {
  const safeRating = typeof rating === 'number' && Number.isFinite(rating) ? rating : 0
  const rounded = Math.max(0, Math.min(5, Math.round(safeRating)))

  return (
    <div className="stars" aria-label={`Rating: ${safeRating.toFixed(1)} out of 5`}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const i = idx + 1
        const isFilled = i <= rounded
        return (
          <Star
            key={idx}
            size={size}
            fill={isFilled ? '#0b5ed7' : 'transparent'}
            color={isFilled ? '#0b5ed7' : 'rgba(15, 23, 42, 0.25)'}
            strokeWidth={2}
          />
        )
      })}
      {showValue ? (
        <span className="muted" style={{ fontWeight: 800, marginLeft: 6 }}>
          {safeRating.toFixed(1)}
        </span>
      ) : null}
    </div>
  )
}

