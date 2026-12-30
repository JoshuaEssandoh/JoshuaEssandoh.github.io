export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Home supplies the cursor coordinates through CSS variables */}
      <div className="cursor-glow absolute inset-0" />
    </div>
  )
}
