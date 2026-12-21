// Paso a paso del flujo de citas, al estilo de la identidad visual:
// círculos conectados por una línea con etiquetas debajo

export default function Stepper({ steps, current }) {
  const pct = steps.length > 1 ? (current / (steps.length - 1)) * 100 : 100
  return (
    <div>
      <div className="relative flex justify-between">
        <div className="absolute left-0 right-0 top-3 h-0.5 rounded bg-navy-200" />
        <div
          className="absolute left-0 top-3 h-0.5 rounded bg-navy-800 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
        {steps.map((_, i) => {
          const done = i < current
          const active = i === current
          return (
            <div
              key={i}
              className={`relative z-10 grid h-6 w-6 place-items-center rounded-full border-2 text-[11px] font-bold transition ${
                done || active
                  ? 'border-navy-800 bg-navy-800 text-white'
                  : 'border-navy-200 bg-white text-navy-300'
              } ${active ? 'ring-4 ring-navy-800/15' : ''}`}
            >
              {done ? '✓' : i + 1}
            </div>
          )
        })}
      </div>
      <div className="mt-1.5 flex">
        {steps.map((label, i) => (
          <span
            key={i}
            className={`flex-1 text-center text-[11px] font-medium sm:text-xs ${
              i === current ? 'text-navy-900' : 'text-navy-500'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
