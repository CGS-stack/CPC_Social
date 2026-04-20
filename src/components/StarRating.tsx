import { useState } from 'react'

interface StarRatingProps {
  value: number
  onChange: (value: number) => void
  label: string
}

export function StarRating({ value, onChange, label }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className="rating-row">
      <span className="rating-label">{label}</span>
      <div className="stars" role="group" aria-label={`${label} rating`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star ${star <= (hovered || value) ? 'star--filled' : ''}`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            aria-label={`${star} star${star !== 1 ? 's' : ''}`}
            aria-pressed={value === star}
          >
            ★
          </button>
        ))}
        <span className="rating-value">
          {value > 0 ? `${value}/5` : '—'}
        </span>
      </div>
    </div>
  )
}
