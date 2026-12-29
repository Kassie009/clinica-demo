// Layout del tablero: sidebar azul marino (identidad), topbar con campana
// funcional (citas de hoy sin confirmar) y avatar, versión móvil con menú
// deslizante. Usable desde el teléfono (RNF-CL-04).
// Servicios, Reportes y Configuración son del dueño; ni recepción ni doctores
// con agenda propia acceden aunque escriban la URL (CU-05, CU-06).

import { useMemo, useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../../i18n'
import { useAuth } from '../../store/AuthStore'
import { useStore } from '../../store/AppStore'
import { Logo, ToothIcon } from '../../components/Logo'
import { toISODate } from '../../utils/calendar'
import { CalendarCheck, Users, Sparkles, BarChart3, Settings, LogOut, Bell, Menu, X } from 'lucide-react'

export default function DashboardLayout() {
  const { t, lang } = useLang()
  const { user, logout } = useAuth()
  const store = useStore()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)

  // Notificaciones: citas de hoy sin confirmar (pendiente) o sin recordatorio.
  // La cuenta de un doctor solo ve las suyas (RF-CL-11).
  const notifications = useMemo(() => {
    const today = toISODate(new Date())
    return store.appointments
      .filter(
        (a) =>
          a.date === today &&
          (a.status === 'pendiente' || !a.recordado) &&
          a.status !== 'cancelada' &&
          (!user?.doctorId || (a.doctorId || 'sin') === user.doctorId),
      )
      .sort((a, b) => (a.time < b.time ? -1 : 1))
  }, [store.appointments, user?.doctorId])

  // Guardas por rol (CU-05, CU-06, RF-CL-15):
  // Reportes, Configuración y Servicios: SOLO el dueño
  const location = useLocation()
  const isOwner = user?.role === 'doctor' && !user?.doctorId
  const path = location.pathname
  const ownerOnly = path.startsWith('/tablero/reportes') || path.startsWith('/tablero/configuracion') || path.startsWith('/tablero/servicios')
  if (!isOwner && ownerOnly) return <Navigate to="/tablero" replace />

  const NAV = [
    { to: '/tablero', key: 'db.agenda', icon: CalendarCheck, end: true },
    { to: '/tablero/pacientes', key: 'db.patients', icon: Users },
    // Servicios, Reportes y Configuracion: solo el dueno (CU-05/CU-06)
    ...(isOwner ? [{ to: '/tablero/servicios', key: 'db.services', icon: Sparkles }] : []),
    // Reportes y Configuracion: solo el dueno
    ...(isOwner ? [{ to: '/tablero/reportes', key: 'db.reports', icon: BarChart3 }] : []),
    ...(isOwner ? [{ to: '/tablero/configuracion', key: 'db.settings', icon: Settings }] : []),
  ]

  function exit() {
    logout()
    navigate('/tablero/login', { replace: true })
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-navy-950 text-white">
      <div className="px-5 py-5">
        <Logo light />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-white text-navy-950 shadow-sm' : 'text-navy-200 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon className="h-[18px] w-[18px]" />
            {t(item.key)}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <button
          onClick={exit}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy-200 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-[18px] w-[18px]" />
          {t('db.logout')}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-dvh bg-surface">
      {/* Sidebar escritorio */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 md:block">{sidebar}</aside>

      {/* Sidebar móvil */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 shadow-2xl">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-navy-100 bg-white px-4 sm:px-6">
          <button className="grid h-9 w-9 place-items-center rounded-lg text-navy-900 md:hidden" onClick={() => setOpen(true)} aria-label="Menú">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="md:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-white">
              <ToothIcon className="h-5 w-5" />
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            {/* Campana funcional: citas de hoy por confirmar / sin recordatorio */}
            <div className="relative">
              <button
                onClick={() => setBellOpen((v) => !v)}
                className="relative grid h-9 w-9 place-items-center rounded-full text-navy-700 transition hover:bg-navy-50"
                aria-label="Notificaciones"
              >
                <Bell className="h-5 w-5" />
                {notifications.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold-500 px-0.5 text-[9px] font-bold text-white">
                    {notifications.length}
                  </span>
                )}
              </button>
              {bellOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setBellOpen(false)} />
                  <div className="absolute right-0 top-11 z-50 w-72 rounded-2xl bg-white p-3 shadow-[0_18px_40px_-16px_rgba(16,26,61,0.4)] ring-1 ring-navy-100/70">
                    <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                      {t('bell.title')}
                    </p>
                    {notifications.length === 0 ? (
                      <p className="px-2 pb-2 text-sm text-navy-500">{t('bell.empty')}</p>
                    ) : (
                      <ul className="max-h-72 space-y-1 overflow-y-auto">
                        {notifications.map((a) => {
                          const svc = store.services.find((s) => s.id === a.serviceId)
                          return (
                            <li key={a.id}>
                              <button
                                onClick={() => { setBellOpen(false); navigate('/tablero') }}
                                className="flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-surface-2"
                              >
                                <span
                                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: svc?.color || '#94a3b8' }}
                                />
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-semibold text-navy-900">{a.name}</span>
                                  <span className="block text-xs text-navy-500">
                                    {a.time} · {svc?.[lang]} · {t(`st.${a.status}`)}
                                  </span>
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </>
              )}
            </div>
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-navy-950 text-sm font-bold text-gold-300"
              title={user?.name}
            >
              {user?.name?.[0] || 'F'}
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6">
          <Outlet />
        </main>

        <footer className="px-6 pb-4 text-center text-xs text-navy-400">
          {t('demo.badge')} · {t(`db.role.${user?.role}`)}
        </footer>
      </div>
    </div>
  )
}
