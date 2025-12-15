import { useState } from 'react'
import Button from './Button.tsx'
import RateSelector from './RateSelector.tsx'

const TOTAL_RATING = 5

export default function Card() {
  const [rating, setRating] = useState(0)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(false)

  function handleRating(rating: number) {
    setRating(rating)
    setError(false)
  }

  return (
    <section className="flex max-w-[25.75rem] flex-col gap-[var(--spacing-400)] rounded-2xl [background-image:var(--surface-elevated)] p-[var(--spacing-500)]">
      {!success && (
        <>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--chip-bg)]">
            <img src="./assets/images/icon-star.svg" alt="" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-[var(--spacing-200)]">
            <h1 className="text-preset2">How did we do?</h1>
            <p className="text-preset5-regular text-[var(--fg-secondary)]">
              Please let us know how we did with your support request. All feedback is appreciated
              to help us improve our offering!
            </p>
            <RateSelector onChange={handleRating} rating={rating} totalRating={TOTAL_RATING} />
          </div>
          <Button
            onClick={() => {
              if (rating === 0) setError(true)
              if (rating !== 0) setSuccess(true)
            }}
          />
        </>
      )}
      {success && (
        <div className="flex flex-col items-center gap-[var(--spacing-400)] text-center">
          <img src="./assets/images/illustration-thank-you.svg" alt="Illustration thank you" />
          <p className="text-preset4-regular mb-4 rounded-4xl bg-[var(--chip-bg)] pt-2 pr-8 pb-2 pl-8 text-[var(--chip-fg-invert)]">
            You selected {rating} out of {TOTAL_RATING}
          </p>
          <p className="text-preset1">Thank you!</p>
          <p className="text-preset4-regular text-[var(--fg-secondary)]">
            We appreciate you taking the time to give a rating. If you ever need more support, don't
            hesitate to get in touch!
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className="text-preset5 flex justify-center text-[var(--on-error)]">
          Please select a rating before submitting.
        </p>
      )}
    </section>
  )
}
