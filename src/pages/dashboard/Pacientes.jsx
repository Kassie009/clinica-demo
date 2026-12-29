// Registro de pacientes con historial de visitas: fecha y servicio,
// sin notas clínicas — decisión de diseño y cumplimiento (RF-CL-16, RNF-CL-06).

import { useMemo, useState } from 'react'
import { useLang } from '../../i18n'
import { useStore } from '../../store/AppStore'
import { useAuth } from '../../store/AuthStore'
import { fmtDate } from '../../utils/whatsapp'
import { ChevronDown } from 'lucide-react'

// Nombre corto del doctor para chips
function doctorShortName(id) {
  if (id === 'dra-rivas') return 'Dra. Rivas'
  if (id === 'dr-molina') return 'Dr. Molina'
  return 'Sin asignar'
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
        active ? 'bg-navy-950 text-white' : 'bg-white text-navy-700 ring-1 ring-navy-200 hover:ring-navy-400'
      }`}
    >
      {children}
    </button>
  )
}

export default function Pacientes() {
  const { t, lang } = useLang()
  const store = useStore()
  const { user } = useAuth()
  const [openId, setOpenId] = useState(null)
  // Doctor con cuenta propia: solo sus pacientes (RF-CL-11 aplicado al registro)
  const ownDoctorId = user?.doctorId || null
  const [doctorFilter, setDoctorFilter] = useState(ownDoctorId || 'todos')

  // Pacientes derivados de las citas, filtrados por doctor
  const patients = useMemo(() => {
    if (doctorFilter === 'todos') return store.patients
    return store.patients
      .map((p) => ({ ...p, visits: p.visits.filter((v) => (v.doctorId || 'sin') === doctorFilter) }))
      .filter((p) => p.visits.length > 0)
      .map((p) => ({
        ...p,
        // última visita y orden recalculados tras el filtro
        visits: [...p.visits].sort((x, y) => (x.date < y.date ? 1 : -1)),
      }))
  }, [store.patients, doctorFilter])

  // ¿Qué doctores tienen pacientes? (solo se muestran si puede filtrar)
  const canFilter = !ownDoctorId
  if (!store.patients.length) {
    return (
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-navy-950">{t('pa.title')}</h1>
        <p className="mt-10 text-center text-sm text-navy-400">{t('pa.empty')}</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-navy-950">{t('pa.title')}</h1>
      <p className="mt-1 text-sm text-navy-500">{t('pa.sub')}</p>

      {/* Filtro por doctor (recepción y dueño); el doctor con cuenta ve solo lo suyo */}
      {canFilter ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{t('pa.filterBy')}:</span>
          <FilterChip active={doctorFilter === 'todos'} onClick={() => setDoctorFilter('todos')}>
            {t('ag.doctorAll')}
          </FilterChip>
          {['dra-rivas', 'dr-molina'].map((id) => (
            <FilterChip key={id} active={doctorFilter === id} onClick={() => setDoctorFilter(id)}>
              {doctorShortName(id)}
            </FilterChip>
          ))}
          <span className="ml-auto text-xs text-navy-500">
            {patients.length} {t('pa.count')}
          </span>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{t('pa.filterBy')}:</span>
          <FilterChip active>{doctorShortName(ownDoctorId)}</FilterChip>
          <span className="ml-auto text-xs text-navy-500">
            {patients.length} {t('pa.count')}
          </span>
        </div>
      )}

      <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
        <div className="hidden grid-cols-12 gap-3 border-b border-navy-100 bg-surface-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-navy-500 md:grid">
          <span className="col-span-4">{t('pa.name')}</span>
          <span className="col-span-3">{t('pa.phone')}</span>
          <span className="col-span-2">{t('pa.consent')}</span>
          <span className="col-span-2">{t('pa.visits')}</span>
          <span className="col-span-1 text-right">{t('pa.lastVisit')}</span>
        </div>
        {patients.map((p) => (
          <div key={p.phone} className="border-b border-navy-50 last:border-0">
            <button
              onClick={() => setOpenId(openId === p.phone ? null : p.phone)}
              className="grid w-full grid-cols-12 items-center gap-3 px-4 py-3 text-left text-sm hover:bg-surface-2"
            >
              <span className="col-span-6 flex items-center gap-2.5 md:col-span-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-100 text-xs font-bold text-navy-700">
                  {p.name.split(' ').map((x) => x[0]).slice(0, 2).join('')}
                </span>
                <span className="truncate font-semibold text-navy-900">{p.name}</span>
              </span>
              <span className="col-span-6 text-navy-600 md:col-span-3">{p.phone}</span>
              <span className="hidden md:col-span-2 md:block">
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">
                  {t('pa.yes')}
                </span>
                {p.visits.length >= 2 && (
                  <span className="ml-1.5 rounded-full bg-gold-100 px-2 py-0.5 text-[11px] font-semibold text-gold-600">
                    {t('pa.recurring')}
                  </span>
                )}
              </span>
              <span className="hidden font-semibold text-navy-900 md:col-span-2 md:block">{p.visits.length}</span>
              <span className="hidden text-right text-xs text-navy-500 md:col-span-1 md:block">
                {p.visits[0] ? fmtDate(p.visits[0].date, lang).split(',')[0] : '—'}
              </span>
              <ChevronDown className={`col-span-12 h-4 w-4 text-navy-300 md:hidden ${openId === p.phone ? 'rotate-180' : ''}`} />
            </button>
            {openId === p.phone && (
              <div className="border-t border-navy-50 bg-surface-2 px-4 py-3">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-navy-400">{t('pa.history')}</p>
                <ul className="space-y-1.5 text-sm">
                  {p.visits.map((v, i) => (
                    <li key={i} className="flex items-center gap-3 text-navy-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy-600" />
                      <span className="w-44 shrink-0">{fmtDate(v.date, lang)}</span>
                      <span>{store.services.find((s) => s.id === v.serviceId)?.[lang] || v.serviceId}</span>
                      <span className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        v.status === 'cancelada' ? 'bg-red-50 text-red-600' : 'bg-navy-50 text-navy-600'
                      }`}>
                        {t(`st.${v.status}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
