import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  max?: number
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Оценка ${rating} из ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < rating
        return (
          <Star
            key={i}
            className={`h-4 w-4 ${filled ? 'fill-secondary text-secondary' : 'text-surface-muted'}`}
            aria-hidden
          />
        )
      })}
    </div>
  )
}
