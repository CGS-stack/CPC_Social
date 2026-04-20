import { useState } from 'react'

interface StarRatingProps {
  value: number
  onChange: (value: number) => void
  label: string
  hasError?: boolean
}

export function StarRating({ value, onChange, label, hasError = false }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className={`rating-row ${hasError ? 'rating-row--error' : ''}`}>
      <div className="rating-row__header">
        <span className="rating-label">{label}</span>
        {hasError && <span className="rating-required">Required</span>}
      </div>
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
