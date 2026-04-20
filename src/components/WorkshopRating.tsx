import { useState } from 'react'
import { StarRating } from './StarRating'

interface RatingState {
  overall: number
  content: number
  presenter: number
  relevance: number
  logistics: number
}

interface WorkshopInfo {
  name: string
  date: string
  chapter: string
  facilitator: string
}

const WORKSHOP: WorkshopInfo = {
  name: 'Leadership & Community Impact',
  date: 'April 19, 2026',
  chapter: 'Gamma Pi Chapter',
  facilitator: 'Soror Williams',
}

const RATING_CATEGORIES: { key: keyof RatingState; label: string }[] = [
  { key: 'overall', label: 'Overall Experience' },
  { key: 'content', label: 'Content Quality' },
  { key: 'presenter', label: 'Presenter Effectiveness' },
  { key: 'relevance', label: 'Relevance to Chapter Goals' },
  { key: 'logistics', label: 'Organization & Logistics' },
]

export function WorkshopRating() {
  const [ratings, setRatings] = useState<RatingState>({
    overall: 0,
    content: 0,
    presenter: 0,
    relevance: 0,
    logistics: 0,
  })
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const allRated = Object.values(ratings).every((r) => r > 0)

  const average =
    allRated
      ? (Object.values(ratings).reduce((a, b) => a + b, 0) / RATING_CATEGORIES.length).toFixed(1)
      : null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!allRated) {
      setError('Please rate all categories before submitting.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="screen">
        <div className="success-card">
          <div className="success-icon" aria-hidden>✓</div>
          <h2 className="success-title">Thank You, Soror!</h2>
          <p className="success-message">
            Your feedback for <strong>{WORKSHOP.name}</strong> has been submitted.
          </p>
          <div className="success-score">
            <span className="score-label">Your Average Rating</span>
            <span className="score-value">{average} / 5</span>
          </div>
          <button className="btn btn--outline" onClick={() => { setSubmitted(false); setRatings({ overall: 0, content: 0, presenter: 0, relevance: 0, logistics: 0 }); setComment('') }}>
            Rate Another Workshop
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <header className="aka-header">
        <div className="aka-crest" aria-hidden>ΑΚΑ</div>
        <div className="aka-org">
          <span className="aka-org__name">Alpha Kappa Alpha</span>
          <span className="aka-org__tagline">Sorority, Incorporated®</span>
        </div>
      </header>

      <div className="page-title-block">
        <h1 className="page-title">Workshop Rating</h1>
        <p className="page-subtitle">Help us improve future programs</p>
      </div>

      <div className="workshop-card">
        <div className="workshop-card__badge">Workshop</div>
        <h2 className="workshop-card__name">{WORKSHOP.name}</h2>
        <div className="workshop-card__meta">
          <span>📅 {WORKSHOP.date}</span>
          <span>🏛 {WORKSHOP.chapter}</span>
          <span>👤 {WORKSHOP.facilitator}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <section className="ratings-section">
          <h3 className="section-title">Rate Your Experience</h3>
          {RATING_CATEGORIES.map(({ key, label }) => (
            <StarRating
              key={key}
              label={label}
              value={ratings[key]}
              onChange={(val) => setRatings((prev) => ({ ...prev, [key]: val }))}
            />
          ))}
        </section>

        <section className="comments-section">
          <h3 className="section-title">Additional Comments</h3>
          <textarea
            className="comments-input"
            placeholder="Share your thoughts, suggestions, or highlights from the workshop…"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            maxLength={500}
            aria-label="Additional comments"
          />
          <span className="char-count">{comment.length} / 500</span>
        </section>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button
          type="submit"
          className={`btn btn--primary ${!allRated ? 'btn--disabled' : ''}`}
          disabled={!allRated}
        >
          Submit Rating
        </button>
      </form>
    </div>
  )
}
