// Reportes y exportación: requerimiento Premier (RF-CL-15). La demo de
// diciembre es Avanzado, así que la pantalla queda marcada como Premier.

import { useLang } from '../../i18n'
import { Lock } from 'lucide-react'

export default function Reportes() {
  const { t } = useLang()
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">{t('rp.title')}</h1>
      <div className="mt-6 rounded-3xl border border-dashed border-navy-300 bg-white p-10 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy-50 text-navy-600">
          <Lock className="h-8 w-8" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-navy-900">{t('rp.premier')}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">{t('rp.text')}</p>
        <span className="mt-5 inline-block rounded-full bg-navy-900 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white">
          Premier
        </span>
      </div>
    </div>
  )
}
