export default function Button({ onClick }: { onClick: () => void }) {
  return (
    <>
      <button
        className="text-preset5-semibold cursor-pointer rounded-3xl bg-[var(--accent)] p-4 text-[var(--on-accent)] uppercase hover:bg-[var(--accent-hover)] focus-visible:ring-2 focus-visible:ring-[var(--white)] focus-visible:ring-offset-2 active:scale-98"
        onClick={() => onClick()}
      >
        Submit
      </button>
    </>
  )
}
