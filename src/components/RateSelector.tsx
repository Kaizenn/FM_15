export default function RateSelector({
  rating,
  totalRating,
  onChange,
}: {
  rating: number
  totalRating: number
  onChange: (index: number) => void
}) {
  return (
    <form className="text-preset5 text-[var(--fg-secondary)] min-[420px]:justify-between">
      <fieldset className="flex flex-wrap gap-4">
        <legend className="sr-only">Rate our support from 1 to {totalRating}</legend>
        {Array.from({ length: totalRating }).map((_, index) => {
          const value = index + 1
          return (
            <div key={value}>
              <input
                id={`rate-${value}`}
                type="radio"
                name="rating"
                value={value}
                checked={rating === value}
                className="peer sr-only"
                onChange={() => onChange(value)}
              />
              <label
                htmlFor={`rate-${value}`}
                className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[var(--chip-bg)] peer-checked:bg-[var(--chip-bg-selected)] peer-checked:text-[var(--chip-fg-selected)] peer-focus-visible:border-[var(--white)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--white)] peer-focus-visible:ring-offset-2 hover:bg-[var(--chip-bg-hover)] hover:text-[var(--chip-fg-hover)]"
              >
                {value}
              </label>
            </div>
          )
        })}
      </fieldset>
    </form>
  )
}
