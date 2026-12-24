export default function FilterChip({ active, children, onClick, ...props }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-sm border px-3 py-1.5 font-heading text-xs font-bold tracking-wide uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red ${
        active
          ? 'border-primary-red bg-primary-red text-white'
          : 'border-black/20 bg-white text-black/80 hover:border-primary-red/70 hover:bg-[#fff5f5] hover:text-primary-red active:border-primary-red active:bg-[#fff5f5] active:text-primary-red'
      }`}
      {...props}
    >
      {children}
      {active ? <span className="sr-only"> (selected)</span> : null}
    </button>
  )
}
