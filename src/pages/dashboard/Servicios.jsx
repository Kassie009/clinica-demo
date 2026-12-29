// Configuración de servicios (RF-CL-23): duración obligatoria y precio desde.
// Sin duración correcta no se calculan los huecos (CU-06).

import { useState } from 'react'
import { useLang } from '../../i18n'
import { useStore } from '../../store/AppStore'
import { useAuth } from '../../store/AuthStore'
import { ServiceIcon } from '../../components/icons'
import { CheckCircle2, Lock } from 'lucide-react'

export default function Servicios() {
  const { t, lang } = useLang()
  const store = useStore()
  const { user } = useAuth()
  // Doctor con cuenta propia solo consulta; editar es de dueño/recepción (CU-06)
  // Solo el dueno llega a esta pantalla (guarda del layout); los inputs quedan habilitados
  const canEdit = true
  const [draft, setDraft] = useState(() =>
    Object.fromEntries(store.services.map((s) => [s.id, { duration: String(s.duration), from: String(s.from) }])),
  )
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  function save() {
    const errs = {}
    for (const s of store.services) {
      const d = Number(draft[s.id].duration)
      const p = Number(draft[s.id].from)
      if (!d || d <= 0) errs[`${s.id}-duration`] = t('sv.errDuration')
      if (!p || p <= 0) errs[`${s.id}-from`] = t('sv.errPrice')
    }
    setErrors(errs)
    if (Object.keys(errs).length) return
    for (const s of store.services) {
      store.updateService(s.id, { duration: Number(draft[s.id].duration), from: Number(draft[s.id].from) })
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-navy-950">{t('sv.title')}</h1>
          <p className="mt-1 text-sm text-navy-500">{t('sv.sub')}</p>
        </div>
        {canEdit ? (
          <button
            onClick={save}
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            <CheckCircle2 className="h-4 w-4" /> {t('sv.save')}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-4 py-2 text-xs font-semibold text-navy-600">
            <Lock className="h-3.5 w-3.5" /> {t('sv.readonly')}
          </span>
        )}
      </div>
      {/* Solo el dueno llega a esta pantalla (guarda del layout) */}

      {saved && (
        <p className="mt-4 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 ring-1 ring-green-200">
          ✓ {t('sv.saved')}
        </p>
      )}

      <div className="mt-5 space-y-3">
        {store.services.map((s) => (
          <div key={s.id} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-4">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                style={{ backgroundColor: s.color }}
              >
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-900">{s[lang]}</p>
                <p className="truncate text-xs text-navy-500">{s.desc[lang]}</p>
              </div>
              <div className="flex flex-wrap items-end gap-4">
                <div className="w-32">
                  <label className="block text-[11px] font-semibold text-navy-500">{t('sv.duration')}</label>
                  <input
                    type="number"
                    min="5"
                    step="5"
                    disabled={!canEdit}
                    className="input mt-1 disabled:cursor-not-allowed disabled:bg-navy-50 disabled:text-navy-400"
                    value={draft[s.id].duration}
                    onChange={(e) => setDraft({ ...draft, [s.id]: { ...draft[s.id], duration: e.target.value } })}
                  />
                  {errors[`${s.id}-duration`] && <p className="mt-1 text-[10px] text-red-600">{errors[`${s.id}-duration`]}</p>}
                </div>
                <div className="w-36">
                  <label className="block text-[11px] font-semibold text-navy-500">{t('sv.price')}</label>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    disabled={!canEdit}
                    className="input mt-1 disabled:cursor-not-allowed disabled:bg-navy-50 disabled:text-navy-400"
                    value={draft[s.id].from}
                    onChange={(e) => setDraft({ ...draft, [s.id]: { ...draft[s.id], from: e.target.value } })}
                  />
                  {errors[`${s.id}-from`] && <p className="mt-1 text-[10px] text-red-600">{errors[`${s.id}-from`]}</p>}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-semibold text-navy-500">{t('sv.active')}</span>
                  <span
                    className={`mt-2 block h-6 w-11 rounded-full p-0.5 transition ${
                      s.active !== false ? 'bg-green-500' : 'bg-navy-200'
                    }`}
                    title={s.active !== false ? t('sv.active') : '—'}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-white shadow transition ${
                        s.active !== false ? 'translate-x-5' : ''
                      }`}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
