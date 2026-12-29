// Acceso al tablero: correo y contraseña (RF-CL-24). Demo con dos cuentas
// para mostrar los permisos por rol: doctor/dueño y recepción (CU-05).

import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../../i18n'
import { useAuth } from '../../store/AuthStore'
import { DEMO_ACCOUNTS } from '../../data/clinic'
import { Logo } from '../../components/Logo'
import { ArrowLeft } from 'lucide-react'

export default function Login() {
  const { t } = useLang()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  // Tras iniciar sesión: a la agenda. "Recepción" nunca aterriza en reportes
  // ni configuración (CU-05); si la sesión expiró en otra vista, se ignora.

  function submit(e) {
    e.preventDefault()
    if (login(email, password)) {
      // La agenda es el inicio natural del turno. Para recepción se ignora la
      // ruta guardada (p. ej. si la sesión expiró en reportes/configuración).
      const savedFrom = location.state?.from?.pathname
      const isRecepcion = email.trim().toLowerCase() === DEMO_ACCOUNTS.recepcion.email
      const target = !isRecepcion && savedFrom?.startsWith('/tablero') ? savedFrom : '/tablero'
      navigate(target, { replace: true })
    } else {
      setError(true)
    }
  }

  function fill(account) {
    setEmail(account.email)
    setPassword(account.password)
    setError(false)
  }

  return (
    <div className="grid min-h-dvh place-items-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center">
          <Logo light />
          <p className="mt-2 text-xs text-navy-200">{t('demo.badge')}</p>
        </div>

        <form onSubmit={submit} className="rounded-3xl bg-white p-7 shadow-2xl">
          <h1 className="font-display text-2xl font-semibold text-navy-950">{t('login.title')}</h1>
          <p className="mt-1 text-xs text-navy-500">{t('login.sub')}</p>

          <div className="mt-5 space-y-3.5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-navy-800">{t('login.email')}</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-navy-800">{t('login.password')}</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && <p className="mt-3 text-xs font-medium text-red-600">{t('login.error')}</p>}

          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-navy-900 px-5 py-3 font-semibold text-white shadow-md shadow-navy-900/20 transition hover:bg-navy-700"
          >
            {t('login.enter')}
          </button>

          <p className="mt-4 text-center text-[11px] text-navy-400">{t('login.recovery')}</p>
        </form>

        <div className="mt-4 rounded-2xl bg-white/5 p-4 text-xs text-navy-200 ring-1 ring-white/10">
          <p className="font-semibold text-white">{t('login.demoHint')}</p>
          <button onClick={() => fill(DEMO_ACCOUNTS.doctor)} className="mt-2 block w-full rounded-lg px-2 py-1.5 text-left hover:bg-white/10">
            <strong>doctor@demo.mx</strong> / demo123 — {t('login.demoDoctor')}
          </button>
          <button onClick={() => fill(DEMO_ACCOUNTS.doctor2)} className="block w-full rounded-lg px-2 py-1.5 text-left hover:bg-white/10">
            <strong>molina@demo.mx</strong> / demo123 — {t('login.demoDoctor2')}
          </button>
          <button onClick={() => fill(DEMO_ACCOUNTS.recepcion)} className="block w-full rounded-lg px-2 py-1.5 text-left hover:bg-white/10">
            <strong>recepcion@demo.mx</strong> / demo123 — {t('login.demoReception')}
          </button>
        </div>

        <div className="mt-5 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-medium text-navy-200 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> {t('login.backSite')}
          </Link>
        </div>
      </div>
    </div>
  )
}
