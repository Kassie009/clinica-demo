// Reportes y exportación de agenda (RF-CL-15, Premier).
// En la demo aparece deshabilitado; el equipo puede activarlo con el toggle
// "modo demostración" para mostrar cómo funciona (solo local, no es Premier real).

import { useMemo, useState } from 'react'
import { useLang } from '../../i18n'
import { useStore } from '../../store/AppStore'
import { useAuth } from '../../store/AuthStore'
import { fromISODate, toISODate, addDays } from '../../utils/calendar'
import { fmtDate } from '../../utils/whatsapp'
import { Lock, Download, Eye, EyeOff, FileSpreadsheet } from 'lucide-react'

const KEY_DEMO = 'onvexa_demo_reports_unlocked'

export default function Reportes() {
  const { t, lang } = useLang()
  const store = useStore()
  const { user } = useAuth()
  const isDoctor = user?.role === 'doctor'
  const [unlocked, setUnlocked] = useState(() => localStorage.getItem(KEY_DEMO) === '1')

  const today = toISODate(new Date())
  const [range, setRange] = useState('week')
  const [from, setFrom] = useState(today)

  const toDate = useMemo(() => {
    if (range === 'day') return from
    if (range === 'week') return addDays(from, 7)
    if (range === 'month') {
      const d = fromISODate(from)
      return toISODate(new Date(d.getFullYear(), d.getMonth() + 1, 0))
    }
    return addDays(from, 30)
  }, [range, from])

  const rows = useMemo(
    () => store.appointments
      .filter((a) => a.date >= from && a.date <= toDate)
      .sort((a, b) => (a.date + a.time < b.date + b.time ? -1 : 1)),
    [store.appointments, from, toDate],
  )

  const byStatus = useMemo(() => {
    const acc = {}
    for (const a of rows) acc[a.status] = (acc[a.status] || 0) + 1
    return acc
  }, [rows])

  const byDoctor = useMemo(() => {
    const acc = {}
    for (const a of rows) {
      if (a.status === 'cancelada') continue
      const key = a.doctorId || 'sin'
      acc[key] = (acc[key] || 0) + 1
    }
    return acc
  }, [rows])

  const income = rows.filter((a) => a.status !== 'cancelada').reduce((s, a) => s + (a.price || 0), 0)

  // Exportar CSV: solo datos de agenda, nunca notas clínicas (CU-07)
  function exportCSV() {
    const svc = (id) => store.services.find((s) => s.id === id)?.es || id
    const doc = (id) => (id === 'dra-rivas' ? 'Dra. Rivas' : id === 'dr-molina' ? 'Dr. Molina' : 'Sin asignar')
    const header = ['Fecha', 'Hora', 'Paciente', 'Telefono', 'Servicio', 'Doctor', 'Estado', 'Motivo']
    const lines = rows.map((a) => [a.date, a.time, a.name, a.phone, svc(a.serviceId), doc(a.doctorId), a.status, a.reason])
    const csv = [header, ...lines].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agenda_${from}_${toDate}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  function toggle() {
    const next = !unlocked
    setUnlocked(next)
    localStorage.setItem(KEY_DEMO, next ? '1' : '0')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-navy-950">{t('rp.title')}</h1>
        {/* Toggle de demostración: solo para mostrar la pantalla al equipo */}
        <button
          onClick={toggle}
          className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-gold-100/50 px-4 py-2 text-xs font-semibold text-gold-600 transition hover:bg-gold-100"
          title={t('rp.demoToggle')}
        >
          {unlocked ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {unlocked ? t('rp.demoOff') : t('rp.demoOn')}
        </button>
      </div>

      {!unlocked ? (
        <div className="mt-6 rounded-3xl border border-dashed border-navy-300 bg-white p-10 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy-50 text-navy-600">
            <Lock className="h-8 w-8" />
          </span>
          <h2 className="mt-4 text-lg font-bold text-navy-950">{t('rp.premier')}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">{t('rp.text')}</p>
          <span className="mt-5 inline-block rounded-full bg-navy-950 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white">
            Premier
          </span>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          <p className="rounded-xl bg-gold-100/60 px-4 py-2.5 text-xs font-medium text-gold-600">{t('rp.demoNote')}</p>

          {/* Filtros */}
          <div className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
            <div>
              <label className="block text-xs font-semibold text-navy-700">{t('rp.period')}</label>
              <select className="input mt-1 w-36" value={range} onChange={(e) => setRange(e.target.value)}>
                <option value="day">{t('ag.view.day')}</option>
                <option value="week">{t('ag.view.week')}</option>
                <option value="month">{t('ag.view.month')}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-700">{t('rp.from')}</label>
              <input type="date" className="input mt-1 w-44" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <p className="ml-auto text-xs text-navy-500">{fmtDate(from, lang)} → {fmtDate(toDate, lang)}</p>
          </div>

          {/* KPIs del periodo */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MiniKpi label={t('rp.total')} value={rows.length} />
            <MiniKpi label={t('rp.confirmed')} value={byStatus.confirmada || 0} />
            <MiniKpi label={t('rp.cancelled')} value={byStatus.cancelada || 0} />
            <MiniKpi label={t('rp.noshow')} value={byStatus.no_asistio || 0} />
            {isDoctor && (
              <MiniKpi label={t('rp.income')} value={`$${income.toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')}`} />
            )}
          </div>

          {/* Citas por doctor */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-2xl bg-white px-4 py-3 text-sm shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{t('ag.byDoctor')}</span>
            <span className="text-navy-700">Dra. Rivas: <strong className="font-semibold text-navy-950">{byDoctor['dra-rivas'] || 0}</strong></span>
            <span className="text-navy-700">Dr. Molina: <strong className="font-semibold text-navy-950">{byDoctor['dr-molina'] || 0}</strong></span>
            <span className="text-navy-500">Sin asignar: {byDoctor['sin'] || 0}</span>
          </div>

          {/* Tabla */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
            <div className="flex items-center justify-between border-b border-navy-100 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{t('rp.table')}</p>
              <button
                onClick={exportCSV}
                disabled={rows.length === 0}
                className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-2 text-xs font-semibold text-white enabled:hover:bg-navy-800 disabled:opacity-40"
              >
                <FileSpreadsheet className="h-4 w-4" /> {t('rp.export')}
              </button>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-surface-2 text-[11px] uppercase tracking-wide text-navy-500">
                  <th className="px-4 py-2.5 font-semibold">{t('bk.date')}</th>
                  <th className="px-4 py-2.5 font-semibold">{t('bk.time')}</th>
                  <th className="px-4 py-2.5 font-semibold">{t('pa.name')}</th>
                  <th className="hidden px-4 py-2.5 font-semibold sm:table-cell">{t('bk.service')}</th>
                  <th className="px-4 py-2.5 font-semibold">{t('rp.status')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.id} className="border-t border-navy-50">
                    <td className="px-4 py-2.5 text-navy-700">{fmtDate(a.date, lang).split(',')[0]}</td>
                    <td className="px-4 py-2.5 text-navy-700">{a.time}</td>
                    <td className="px-4 py-2.5 font-medium text-navy-900">{a.name}</td>
                    <td className="hidden px-4 py-2.5 text-navy-600 sm:table-cell">{store.services.find((s) => s.id === a.serviceId)?.[lang] || a.serviceId}</td>
                    <td className="px-4 py-2.5">{t(`st.${a.status}`)}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan="5" className="px-4 py-10 text-center text-sm text-navy-400">{t('rp.empty')}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function MiniKpi({ label, value }) {
  return (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">{label}</p>
      <p className="mt-1 font-display text-xl font-semibold text-navy-950">{value}</p>
    </div>
  )
}
