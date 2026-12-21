// Agenda del tablero (RF-CL-12/13/14): lista del día, vista semanal y mensual,
// acciones por cita (confirmar, reprogramar, cancelar, recordatorio por
// WhatsApp) y resumen. Los ingresos estimados solo los ve el doctor o dueño (CU-05).

import { useMemo, useState } from 'react'
import { useLang } from '../../i18n'
import { useStore } from '../../store/AppStore'
import { useAuth } from '../../store/AuthStore'
import { freeSlots, addDays, toISODate, fromISODate } from '../../utils/calendar'
import { fmtDate, fmtTime, reminderMessage, waLink } from '../../utils/whatsapp'
import { ChevronLeft, ChevronRight, MessageCircle, CalendarClock, XCircle, CheckCircle2, Repeat2, BellRing } from 'lucide-react'

const STATUS_STYLES = {
  pendiente: 'bg-amber-50 text-amber-700 ring-amber-200',
  confirmada: 'bg-green-50 text-green-700 ring-green-200',
  reprogramada: 'bg-purple-50 text-purple-700 ring-purple-200',
  cancelada: 'bg-red-50 text-red-600 ring-red-200',
  completada: 'bg-navy-50 text-navy-700 ring-navy-200',
}

export default function Agenda() {
  const { t, lang } = useLang()
  const store = useStore()
  const { user } = useAuth()
  const isDoctor = user?.role === 'doctor'

  const today = toISODate(new Date())
  const [view, setView] = useState('day')
  const [date, setDate] = useState(today)
  const [rescheduling, setRescheduling] = useState(null) // cita en modal

  const apptsOf = (iso) =>
    store.appointments.filter((a) => a.date === iso).sort((a, b) => (a.time < b.time ? -1 : 1))

  // Resumen (RF-CL-14): semana, ingresos del día y % de confirmadas
  const weekStart = useMemo(() => {
    const d = fromISODate(date)
    const offset = (d.getDay() + 6) % 7 // lunes
    d.setDate(d.getDate() - offset)
    return toISODate(d)
  }, [date])

  const weekAppts = useMemo(() => {
    const out = []
    for (let i = 0; i < 7; i++) out.push(...apptsOf(addDays(weekStart, i)))
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekStart, store.appointments])

  const dayAppts = apptsOf(date)
  const active = dayAppts.filter((a) => a.status !== 'cancelada')
  const confirmedWeek = weekAppts.filter((a) => a.status === 'confirmada' || a.status === 'completada').length
  const pct = weekAppts.filter((a) => a.status !== 'cancelada').length
    ? Math.round((confirmedWeek / weekAppts.filter((a) => a.status !== 'cancelada').length) * 100)
    : 0
  const incomeToday = active.reduce((sum, a) => sum + (a.price || 0), 0)

  function shift(n) {
    setDate(addDays(date, n))
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">{t('db.agenda')}</h1>
        <div className="flex rounded-full border border-navy-200 bg-white p-0.5 text-sm font-semibold">
          {['day', 'week', 'month'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 transition ${
                view === v ? 'bg-navy-900 text-white' : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              {t(`ag.view.${v}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Resumen */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <SummaryCard label={t('ag.weekCount')} value={weekAppts.filter((a) => a.status !== 'cancelada').length} />
        {isDoctor ? (
          <SummaryCard
            label={t('ag.incomeToday')}
            value={`$${incomeToday.toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')}`}
            note={t('ag.incomeNote')}
          />
        ) : (
          <SummaryCard label={t('ag.summary')} value={dayAppts.length} />
        )}
        <SummaryCard label={t('ag.confirmedPct')} value={`${pct}%`} />
      </div>

      {view === 'day' && (
        <>
          {/* Navegación de fecha */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button onClick={() => shift(-1)} className="grid h-9 w-9 place-items-center rounded-full border border-navy-200 bg-white text-navy-700 hover:bg-navy-50">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[190px] text-center font-bold text-navy-900">{fmtDate(date, lang)}</span>
              <button onClick={() => shift(1)} className="grid h-9 w-9 place-items-center rounded-full border border-navy-200 bg-white text-navy-700 hover:bg-navy-50">
                <ChevronRight className="h-4 w-4" />
              </button>
              {date !== today && (
                <button onClick={() => setDate(today)} className="ml-1 rounded-full bg-navy-50 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:bg-navy-100">
                  {t('ag.today')}
                </button>
              )}
            </div>
          </div>

          {/* Lista del día */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
            {dayAppts.length === 0 && (
              <p className="py-14 text-center text-sm text-navy-400">
                {t('ag.closedDay')}
              </p>
            )}
            {dayAppts.map((a, i) => (
              <AppointmentRow
                key={a.id}
                appt={a}
                bordered={i > 0}
                onReschedule={() => setRescheduling(a)}
              />
            ))}
          </div>
        </>
      )}

      {view === 'week' && <WeekView weekStart={weekStart} apptsOf={apptsOf} onSelect={setDate} setView={setView} />}

      {view === 'month' && <MonthView date={date} onSelect={(iso) => { setDate(iso); setView('day') }} apptsOf={apptsOf} />}

      {/* Modal de reprogramación */}
      {rescheduling && <RescheduleModal appt={rescheduling} onClose={() => setRescheduling(null)} />}
    </div>
  )
}

function SummaryCard({ label, value, note }) {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-navy-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold text-navy-900">{value}</p>
      {note && <p className="mt-0.5 text-[10px] text-navy-400">{note}</p>}
    </div>
  )
}

function AppointmentRow({ appt, bordered, onReschedule }) {
  const { t, lang } = useLang()
  const store = useStore()
  const service = store.services.find((s) => s.id === appt.serviceId)
  const cancelled = appt.status === 'cancelada'

  return (
    <div className={`flex flex-wrap items-center gap-3 px-4 py-3.5 ${bordered ? 'border-t border-navy-100' : ''} ${cancelled ? 'opacity-50' : ''}`}>
      <span className="w-20 shrink-0 text-sm font-bold text-navy-800">{fmtTime(appt.time, lang)}</span>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: service?.color || '#94a3b8' }} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-navy-900">{appt.name}</p>
        <p className="truncate text-xs text-navy-500">{service?.[lang] || appt.serviceId}</p>
      </div>
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${STATUS_STYLES[appt.status]}`}>
        {t(`st.${appt.status}`)}
      </span>

      {!cancelled && (
        <div className="flex items-center gap-1.5">
          {appt.status === 'pendiente' && (
            <ActionBtn title={t('ac.confirm')} onClick={() => store.setStatus(appt.id, 'confirmada')}>
              <CheckCircle2 className="h-4 w-4" />
            </ActionBtn>
          )}
          <ActionBtn title={t('ac.reschedule')} onClick={onReschedule}>
            <Repeat2 className="h-4 w-4" />
          </ActionBtn>
          <ActionBtn title={t('ac.cancel')} danger onClick={() => window.confirm(t('ac.cancelConfirm')) && store.setStatus(appt.id, 'cancelada')}>
            <XCircle className="h-4 w-4" />
          </ActionBtn>
          {appt.status !== 'completada' && (
            <ActionBtn title={t('ac.complete')} onClick={() => store.setStatus(appt.id, 'completada')}>
              <CalendarClock className="h-4 w-4" />
            </ActionBtn>
          )}
          <a
            href={waLink(reminderMessage({ date: appt.date, time: appt.time }, lang))}
            target="_blank"
            rel="noreferrer"
            onClick={() => store.markReminded(appt.id)}
            title={appt.recordado ? t('ac.reminded') : t('ac.remind')}
            className={`grid h-9 w-9 place-items-center rounded-xl transition ${
              appt.recordado
                ? 'bg-green-50 text-green-600 ring-1 ring-green-200'
                : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
            }`}
          >
            {appt.recordado ? <BellRing className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
          </a>
        </div>
      )}
      {cancelled && <span className="text-[11px] text-navy-400">{t('ac.cancelledCannot')}</span>}
    </div>
  )
}

function ActionBtn({ title, onClick, danger, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`grid h-9 w-9 place-items-center rounded-xl transition ${
        danger ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
      }`}
    >
      {children}
    </button>
  )
}

function WeekView({ weekStart, apptsOf, onSelect, setView }) {
  const { t, lang } = useLang()
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  return (
    <div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-navy-400">
        {t('ag.weekOf')} {fmtDate(weekStart, lang)}
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-7">
        {days.map((iso) => {
          const list = apptsOf(iso).filter((a) => a.status !== 'cancelada')
          return (
            <button
              key={iso}
              onClick={() => { onSelect(iso); setView('day') }}
              className="rounded-2xl border border-navy-100 bg-white p-3 text-left shadow-sm transition hover:border-navy-300"
            >
              <p className="text-xs font-bold text-navy-900">{t(`dow.short.${fromISODate(iso).getDay()}`)} {fromISODate(iso).getDate()}</p>
              <div className="mt-2 space-y-1.5">
                {list.slice(0, 3).map((a) => (
                  <div key={a.id} className="flex items-center gap-1.5 text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-navy-600" />
                    <span className="truncate text-navy-700">{fmtTime(a.time, lang)} {a.name.split(' ')[0]}</span>
                  </div>
                ))}
                {list.length > 3 && <p className="text-[10px] text-navy-400">+{list.length - 3}</p>}
                {list.length === 0 && <p className="text-[10px] text-navy-300">—</p>}
              </div>
            </button>
          )
        })}
      </div>
      {days.every((iso) => apptsOf(iso).length === 0) && (
        <p className="mt-6 text-center text-sm text-navy-400">{t('ag.emptyWeek')}</p>
      )}
    </div>
  )
}

function MonthView({ date, onSelect, apptsOf }) {
  const { t } = useLang()
  const base = fromISODate(date)
  const year = base.getFullYear()
  const month = base.getMonth()
  const first = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const offset = (first.getDay() + 6) % 7 // lunes primero

  return (
    <div className="mt-6">
      <p className="font-bold text-navy-900">
        {t(`month.${month + 1}`)} {year}
      </p>
      <div className="mt-3 grid grid-cols-7 gap-1.5 text-center text-xs">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <span key={d} className="pb-1 font-semibold text-navy-400">{t(`dow.short.${d}`)}</span>
        ))}
        {Array.from({ length: offset }).map((_, i) => (
          <span key={`x${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const iso = toISODate(new Date(year, month, i + 1))
          const count = apptsOf(iso).filter((a) => a.status !== 'cancelada').length
          return (
            <button
              key={iso}
              onClick={() => onSelect(iso)}
              className={`rounded-xl py-2.5 transition ${
                count ? 'bg-navy-900 font-bold text-white hover:bg-navy-700' : 'bg-white text-navy-700 ring-1 ring-navy-100 hover:ring-navy-300'
              }`}
            >
              {i + 1}
              {count > 0 && <span className="block text-[9px] font-medium opacity-80">{count}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RescheduleModal({ appt, onClose }) {
  const { t, lang } = useLang()
  const store = useStore()
  const days = useMemo(() => {
    // 14 días abiertos a partir de hoy
    const out = []
    let iso = toISODate(new Date())
    for (let i = 0; i < 60 && out.length < 14; i++) {
      const slots = freeSlots(iso, appt.duration, store.appointments, appt.id)
      if (slots.length) out.push(iso)
      const d = fromISODate(iso)
      d.setDate(d.getDate() + 1)
      iso = toISODate(d)
    }
    return out
  }, [appt, store.appointments])

  const [newDate, setNewDate] = useState(days[0] || appt.date)
  const slots = useMemo(() => freeSlots(newDate, appt.duration, store.appointments, appt.id), [newDate, appt, store.appointments])
  const [newTime, setNewTime] = useState(null)

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy-950/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-bold text-navy-900">{t('ac.move')}</h2>
        <p className="mt-0.5 text-xs text-navy-500">{appt.name} · {fmtDate(appt.date, lang)} {fmtTime(appt.time, lang)}</p>

        <label className="mt-4 block text-xs font-semibold text-navy-700">{t('ac.newDate')}</label>
        <select className="input mt-1" value={newDate} onChange={(e) => { setNewDate(e.target.value); setNewTime(null) }}>
          {days.map((iso) => (
            <option key={iso} value={iso}>{fmtDate(iso, lang)}</option>
          ))}
        </select>

        <label className="mt-4 block text-xs font-semibold text-navy-700">{t('ac.newTime')}</label>
        {slots.length === 0 ? (
          <p className="mt-1 text-xs text-navy-400">{t('ac.noSlots')}</p>
        ) : (
          <div className="mt-2 grid grid-cols-4 gap-2">
            {slots.map((s) => (
              <button
                key={s}
                onClick={() => setNewTime(s)}
                className={`rounded-lg border px-1 py-2 text-xs font-semibold transition ${
                  newTime === s ? 'border-navy-800 bg-navy-900 text-white' : 'border-navy-100 text-navy-800 hover:bg-navy-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-full border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50">
            {t('bk.back')}
          </button>
          <button
            disabled={!newTime}
            onClick={() => { store.moveTo(appt.id, newDate, newTime); onClose() }}
            className="flex-1 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white enabled:hover:bg-navy-700 disabled:opacity-40"
          >
            {t('ac.save')}
          </button>
        </div>
      </div>
    </div>
  )
}
