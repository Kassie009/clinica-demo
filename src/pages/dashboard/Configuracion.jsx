import { Link } from 'react-router-dom'
import { useLang } from '../../i18n'
import { CLINIC } from '../../data/clinic'
import { Phone, MapPin, Mail, Clock, FileText } from 'lucide-react'

export default function Configuracion() {
  const { t, lang } = useLang()

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-navy-950">{t('cf.title')}</h1>
      <p className="mt-1 text-sm text-navy-500">{t('cf.sub')}</p>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-navy-900">{t('cf.clinic')}</h2>
          <ul className="mt-4 space-y-3 text-sm text-navy-700">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-navy-500" /> {CLINIC.address}
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-navy-500" /> {CLINIC.phone}
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-navy-500" /> {CLINIC.email}
            </li>
          </ul>
          <p className="mt-4 rounded-xl bg-navy-50 p-3 text-xs text-navy-600">{t('cf.note')}</p>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-navy-700" />
            <h2 className="font-bold text-navy-900">{t('cf.hours')}</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-700">
            {CLINIC.hours.map((h) => (
              <li key={h.day[lang]} className="flex items-center justify-between border-b border-navy-50 pb-2 last:border-0">
                <span>{h.day[lang]}</span>
                <span className="font-semibold text-navy-900">{h.time[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-navy-700" />
            <h2 className="font-bold text-navy-900">{t('cf.privacy')}</h2>
          </div>
          <p className="mt-2 text-sm text-navy-600">{t('bk.privIntro')}</p>
          <Link
            to="/aviso-privacidad"
            className="mt-3 inline-block rounded-full border border-navy-200 px-4 py-2 text-xs font-semibold text-navy-800 hover:bg-navy-50"
          >
            {t('cf.privacyView')}
          </Link>
        </div>
      </div>
    </div>
  )
}
