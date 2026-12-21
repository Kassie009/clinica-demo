// Logotipo de la demo: diente en contenedor redondeado + nombre
export function ToothIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C9.8 2 9 2.9 7.6 2.9 5.9 2.9 4.2 4.2 4.2 7c0 2.1.8 3.5 1.4 5.1.7 1.8 1.1 3.7 1.3 6.1.1 1.5 1 2.6 2 2.6 1.7 0 1.8-2.5 2.1-4.7.2-1.1.5-1.7 1-1.7s.8.6 1 1.7c.3 2.2.4 4.7 2.1 4.7 1 0 1.9-1.1 2-2.6.2-2.4.6-4.3 1.3-6.1.6-1.6 1.4-3 1.4-5.1 0-2.8-1.7-4.1-3.4-4.1C15 2.9 14.2 2 12 2z" />
    </svg>
  )
}

export function Logo({ light = false, compact = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl ${
          light ? 'bg-white text-navy-900' : 'bg-navy-900 text-white'
        }`}
      >
        <ToothIcon className="h-6 w-6" />
      </span>
      {!compact && (
        <span className={`text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
          Clínica Dental <span className={light ? '' : 'text-navy-600'}>Demo</span>
        </span>
      )}
    </div>
  )
}
