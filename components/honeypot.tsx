/** Spam trap: hidden from people and screen readers, but filled in by bots. */
export function Honeypot() {
  return (
    <div className="hidden" aria-hidden="true">
      <input name="_hp" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  )
}
