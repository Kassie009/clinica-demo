// Flujo de citas (RF-CL-08): elegir servicio → día y hora disponibles reales →
// nombre y teléfono con aviso de privacidad → confirmación en pantalla y
// WhatsApp con el mensaje ya escrito. Un hueco ocupado nunca se ofrece (RF-CL-09).

import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useLang } from '../../i18n'
import { useStore } from '../../store/AppStore'
import { SERVICES, REASONS, DOCTORS } from '../../data/clinic'
import { freeSlots, nextOpenDays, fromISODate, isClinicOpen } from '../../utils/calendar'
import { fmtDate, fmtTime, waLink, bookingMessage } from '../../utils/whatsapp'
import Stepper from '../../components/Stepper'
import { ServiceIcon, WhatsAppGlyph } from '../../components/icons'
import { ChevronRight, ArrowLeft, Clock, CheckCircle2, AlertTriangle } from 'lucide-react'

const STEPS_KEYS = ['bk.step1', 'bk.step2', 'bk.step3', 'bk.step4']

export default function Booking() {
  const { t, lang } = useLang()
  const store = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(params.get('service') || null)
  const [doctorId, setDoctorId] = useState(params.get('doctor') || null) // opcional
  const [date, setDate] = useState(null)
  const [time, setTime] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', reason: '', consent: false })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null) // cita creada
  const [slotTaken, setSlotTaken] = useState(false)
  const apptIdRef = useRef(null)

  const service = SERVICES.find((s) => s.id === serviceId)
  const money = (n) => `$${Number(n).toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')}`

  const days = useMemo(() => nextOpenDays(14), [])
  const slots = useMemo(
    () => (date && service ? freeSlots(date, service.duration, store.appointments) : []),
    [date, service, store.appointments],
  )

  function pickService(id) {
    setServiceId(id)
    setDate(null)
    setTime(null)
    setSlotTaken(false)
  }

  function next() {
    if (step === 2) {
      const errs = {}
      if (!form.name.trim()) errs.name = t('bk.errName')
      if (form.phone.replace(/\D/g, '').length < 10) errs.phone = t('bk.errPhone')
      if (!form.consent) errs.consent = t('bk.errConsent')
      setErrors(errs)
      if (Object.keys(errs).length) return
      // La cita se registra al pasar al paso de confirmación: ya vive en el tablero
      if (!apptIdRef.current) register()
    }
    setStep((s) => s + 1)
  }

  // Al entrar al flujo se registra la cita con estado pendiente
  function register() {
    if (apptIdRef.current) return
    const appt = store.addAppointment({
      serviceId,
      date,
      time,
      name: form.name.trim(),
      phone: form.phone.trim(),
      reason: form.reason || REASONS[lang][0],
      consent: form.consent,
      duration: service.duration,
      price: service.from,
      doctorId,
    })
    apptIdRef.current = appt.id
  }

  // CU-01: si el hueco se ocupa durante el proceso se ofrece el siguiente libre.
  // La cita se mueve a uno de los horarios alternativos sugeridos.
  function moveAppt(newDate, newTime) {
    store.moveTo(apptIdRef.current, newDate, newTime)
    setDone({ ...done, date: newDate, time: newTime })
    setDate(newDate)
    setTime(newTime)
    setSlotTaken(false)
  }

  const alternatives = useMemo(() => {
    if (!slotTaken) return []
    const out = []
    const startIdx = Math.max(0, days.indexOf(date))
    for (let i = startIdx; i < days.length && out.length < 3; i++) {
      const d = days[i]
      const free = freeSlots(d, service.duration, store.appointments, apptIdRef.current)
      for (const s of free) {
        if (d === date && s <= time) continue
        out.push({ date: d, time: s })
        if (out.length >= 3) break
      }
    }
    return out
  }, [slotTaken, date, time, service, days, store.appointments])

  const stepLabels = STEPS_KEYS.map((k) => t(k))

  // ---- Pantalla final ----
  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <div className="rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-lg shadow-navy-900/5">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-navy-900">{t('bk.doneTitle')}</h1>
          <p className="mt-2 text-sm text-navy-600">{t('bk.doneSub')}</p>

          <div className="mt-6 space-y-2 rounded-2xl bg-surface-2 p-4 text-left text-sm">
            <Row label={t('bk.service')} value={service[lang]} />
            <Row label={t('bk.date')} value={`${fmtDate(done.date, lang)} · ${fmtTime(done.time, lang)}`} />
            <Row label={t('bk.doctor')} value={DOCTORS.find((d) => d.id === doctorId)?.name || t('bk.doctorAny')} />
            <Row label={t('bk.patient')} value={done.name} />
            <Row label={t('bk.reasonLabel')} value={done.reason} />
          </div>

          <a
            href={waLink(bookingMessage({ serviceId, date: done.date, time: done.time, name: done.name }, lang))}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-md shadow-green-600/25 transition hover:brightness-105"
          >
            <WhatsAppGlyph className="h-5 w-5" /> {t('bk.waOpen')}
          </a>

          <div className="mt-3 flex gap-2">
            <button
              onClick={() => window.location.assign('/')}
              className="flex-1 rounded-full border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50"
            >
              {t('bk.home')}
            </button>
            <button
              onClick={() => {
                apptIdRef.current = null
                setDone(null)
                setStep(0)
                pickService(null)
                setForm({ name: '', phone: '', reason: '', consent: false })
              }}
              className="flex-1 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
            >
              {t('bk.another')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <button onClick={() => (step === 0 ? navigate('/') : setStep((s) => s - 1))} className="inline-flex items-center gap-2 text-sm font-medium text-navy-600 hover:text-navy-900">
        <ArrowLeft className="h-4 w-4" /> {t('bk.back')}
      </button>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900">{t('bk.title')}</h1>
      <p className="mt-1 text-sm text-navy-600">{t('bk.sub')}</p>

      <div className="mt-8">
        <Stepper steps={stepLabels} current={step} />
      </div>

      <div className="mt-8 rounded-3xl border border-navy-100 bg-white p-5 shadow-sm sm:p-7">
        {/* Paso 1: servicio */}
        {step === 0 && (
          <div>
            <h2 className="font-bold text-navy-900">{t('bk.pickService')}</h2>
            <p className="mt-0.5 text-xs text-navy-500">{t('bk.pickServiceHelp')}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SERVICES.filter((s) => s.active !== false).map((s) => (
                <button
                  key={s.id}
                  onClick={() => pickService(s.id)}
                  className={`group rounded-2xl border p-4 text-center transition ${
                    serviceId === s.id
                      ? 'border-navy-800 bg-navy-50 ring-2 ring-navy-800/20'
                      : 'border-navy-100 bg-white hover:border-navy-300 hover:shadow-sm'
                  }`}
                >
                  <span
                    className={`mx-auto grid h-12 w-12 place-items-center rounded-xl transition ${
                      serviceId === s.id ? 'bg-navy-800 text-white' : 'bg-navy-50 text-navy-600 group-hover:scale-105'
                    }`}
                  >
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-sm font-semibold leading-tight text-navy-900">{s[lang]}</p>
                  <p className="mt-1 text-xs text-navy-500">
                    {t('services.from')} {money(s.from)} · {s.duration} {t('services.min')}
                  </p>
                </button>
              ))}
            </div>
            {service && (
              <div className="mt-5 rounded-2xl border border-navy-100 bg-surface-2 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold text-navy-900">{service[lang]}</p>
                  <p className="text-xs text-navy-600">
                    {t('services.from')} <span className="font-bold text-navy-800">{money(service.from)}</span> · {service.duration} {t('services.min')}
                  </p>
                </div>
                <p className="mt-0.5 text-xs text-navy-600">{service.desc[lang]}</p>
                <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-700">
                  {service.includes[lang].map((x) => (
                    <li key={x} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-navy-600" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Paso 2: día y hora disponibles reales */}
        {step === 1 && (
          <div>
            <h2 className="font-bold text-navy-900">{t('bk.pickDate')}</h2>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-navy-50 px-4 py-2.5 text-sm">
              <span className="font-semibold text-navy-800">{t('bk.service')}:</span>
              <span className="text-navy-600">{service?.[lang]}</span>
              <span className="ml-auto inline-flex items-center gap-1 text-xs text-navy-500">
                <Clock className="h-3.5 w-3.5" /> {service?.duration} {t('services.min')}
              </span>
            </div>

            <div className="thin-scroll mt-5 flex gap-2 overflow-x-auto pb-2">
              {days.map((iso) => {
                const d = fromISODate(iso)
                const isToday = iso === days[0]
                const active = date === iso
                return (
                  <button
                    key={iso}
                    onClick={() => {
                      setDate(iso)
                      setTime(null)
                      setSlotTaken(false)
                    }}
                    className={`min-w-[64px] shrink-0 rounded-xl border px-3 py-2.5 text-center transition ${
                      active ? 'border-navy-800 bg-navy-900 text-white' : 'border-navy-100 hover:border-navy-300'
                    }`}
                  >
                    <p className={`text-[10px] font-semibold uppercase ${active ? 'text-navy-200' : 'text-navy-400'}`}>
                      {isToday ? t('bk.today') : t(`dow.short.${d.getDay()}`)}
                    </p>
                    <p className={`text-lg font-bold ${active ? 'text-white' : 'text-navy-900'}`}>{d.getDate()}</p>
                    <p className={`text-[10px] ${active ? 'text-navy-200' : 'text-navy-400'}`}>
                      {t(`month.${d.getMonth() + 1}`).slice(0, 3)}
                    </p>
                  </button>
                )
              })}
            </div>

            {!date && <p className="mt-6 text-center text-sm text-navy-400">↑ {t('bk.pickDate')}</p>}
            {date && !isClinicOpen(date) && (
              <p className="mt-6 text-center text-sm text-navy-500">{t('bk.noSlots')}</p>
            )}
            {date && isClinicOpen(date) && slots.length === 0 && (
              <p className="mt-6 text-center text-sm text-navy-500">{t('bk.noSlots')}</p>
            )}
            {date && slots.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {slots.map((s) => (
                  <button
                    key={s}
                    onClick={() => setTime(s)}
                    className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${
                      time === s
                        ? 'border-navy-800 bg-navy-900 text-white'
                        : 'border-navy-100 text-navy-800 hover:border-navy-300 hover:bg-navy-50'
                    }`}
                  >
                    {fmtTime(s, lang).replace(/ (a\.m\.|p\.m\.|AM|PM)/, '')}
                  </button>
                ))}
              </div>
            )}

            {/* Doctor (opcional): preseleccionado si llega desde su tarjeta */}
            {time && (
              <div className="mt-5">
                <p className="text-xs font-semibold text-navy-700">{t('bk.doctor')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <ChipDoctor active={!doctorId} onClick={() => setDoctorId(null)}>
                    {t('bk.doctorAny')}
                  </ChipDoctor>
                  {DOCTORS.map((d) => (
                    <ChipDoctor key={d.id} active={doctorId === d.id} onClick={() => setDoctorId(d.id)}>
                      {d.name}
                    </ChipDoctor>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Paso 3: datos + consentimiento (RF-CL-07, RF-CL-10) */}
        {step === 2 && (
          <div className="max-w-md">
            <h2 className="font-bold text-navy-900">{t('bk.step3')}</h2>
            <div className="mt-5 space-y-4">
              <Field label={t('bk.name')} error={errors.name}>
                <input
                  className="input"
                  placeholder={t('bk.namePh')}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </Field>
              <Field label={t('bk.phone')} error={errors.phone}>
                <input
                  className="input"
                  inputMode="tel"
                  placeholder={t('bk.phonePh')}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </Field>
              <Field label={t('bk.reason')}>
                <select
                  className="input"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                >
                  <option value="">—</option>
                  {REASONS[lang].map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-navy-50 p-3.5 text-xs text-navy-700">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-navy-800"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                />
                <span>
                  {t('bk.consent.pre')}
                  <Link to="/aviso-privacidad" target="_blank" className="font-semibold text-navy-800 underline">
                    {t('bk.consent.link')}
                  </Link>
                  {t('bk.consent.post')}
                </span>
              </label>
              {errors.consent && <p className="text-xs font-medium text-red-600">{errors.consent}</p>}
            </div>
          </div>
        )}

        {/* Paso 4: confirmación en pantalla + WhatsApp (RF-CL-08) */}
        {step === 3 && <ConfirmStep />}
      </div>

      {step < 3 && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={next}
            disabled={step === 0 ? !serviceId : step === 1 ? !time : false}
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-semibold text-white shadow-md shadow-navy-900/20 transition enabled:hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t('bk.continue')} <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )

  function ConfirmStep() {
    // CU-01: al entrar a la confirmación se valida que el hueco siga libre
    const slotValid = freeSlots(date, service.duration, store.appointments, apptIdRef.current).includes(time)
    const doctor = DOCTORS.find((d) => d.id === doctorId)
    const summary = [
      [t('bk.service'), service?.[lang]],
      [t('bk.date'), `${fmtDate(date, lang)} · ${fmtTime(time, lang)}`],
      [t('bk.doctor'), doctor?.name || t('bk.doctorAny')],
      [t('bk.patient'), form.name],
      [t('bk.phone'), form.phone],
      [t('bk.reasonLabel'), form.reason || REASONS[lang][0]],
    ]
    const blocked = slotTaken || !slotValid
    return (
      <div>
        <h2 className="font-bold text-navy-900">{t('bk.confirmTitle')}</h2>
        <p className="mt-0.5 text-sm text-navy-600">{t('bk.confirmSub')}</p>

        <div className="mt-5 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-surface-2 px-4">
          {summary.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="text-navy-500">{k}</span>
              <span className="text-right font-semibold text-navy-900">{v}</span>
            </div>
          ))}
        </div>

        {blocked && (
          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-700">
              <AlertTriangle className="h-4 w-4" /> {t('bk.slotTaken')}
            </p>
            <p className="mt-1 text-xs text-amber-700">{t('bk.slotTakenMsg')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {alternatives.map((a, i) => (
                <button
                  key={i}
                  onClick={() => moveAppt(a.date, a.time)}
                  className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy-800 ring-1 ring-amber-200 hover:bg-amber-100"
                >
                  {fmtDate(a.date, lang).split(',')[0]}, {fmtTime(a.time, lang)}
                </button>
              ))}
            </div>
          </div>
        )}

        <a
          href={waLink(bookingMessage({ serviceId, date, time, name: form.name, doctorId }, lang))}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => {
            if (blocked) {
              e.preventDefault()
            } else {
              // CU-02: al abrir WhatsApp se marca el flujo como completado
              setDone({ date, time, name: form.name, reason: form.reason || REASONS[lang][0] })
            }
          }}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-white shadow-md transition ${
            blocked ? 'pointer-events-none bg-navy-200' : 'bg-[#25D366] shadow-green-600/25 hover:brightness-105'
          }`}
        >
          <WhatsAppGlyph className="h-5 w-5" /> {t('bk.waOpen')}
        </a>
      </div>
    )
  }
}

function ChipDoctor({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
        active ? 'bg-navy-950 text-white' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
      }`}
    >
      {children}
    </button>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-navy-500">{label}</span>
      <span className="text-right font-semibold text-navy-900">{value}</span>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-navy-800">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}
