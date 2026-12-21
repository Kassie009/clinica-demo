import { Link } from 'react-router-dom'
import { useLang } from '../../i18n'
import { ArrowLeft } from 'lucide-react'

export default function Privacy() {
  const { t } = useLang()
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-navy-600 hover:text-navy-900">
        <ArrowLeft className="h-4 w-4" /> {t('privacy.back')}
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900">{t('privacy.title')}</h1>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-amber-600">{t('privacy.demo')}</p>
      <p className="mt-2 font-medium text-navy-700">{t('bk.privIntro')}</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-700">
        <p>{t('privacy.p1')}</p>
        <p>{t('privacy.p2')}</p>
        <p>{t('privacy.p3')}</p>
      </div>
    </div>
  )
}
