// Layout del tablero: sidebar azul marino (identidad), topbar con campana y
// avatar, versión móvil con menú deslizante. Usable desde el teléfono (RNF-CL-04).

import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useLang } from '../../i18n'
import { useAuth } from '../../store/AuthStore'
import { Logo, ToothIcon } from '../../components/Logo'
import { CalendarCheck, Users, Sparkles, BarChart3, Settings, LogOut, Bell, Menu, X } from 'lucide-react'

export default function DashboardLayout() {
  const { t } = useLang()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const isDoctor = user?.role === 'doctor'

  const NAV = [
    { to: '/tablero', key: 'db.agenda', icon: CalendarCheck, end: true },
    { to: '/tablero/pacientes', key: 'db.patients', icon: Users },
    { to: '/tablero/servicios', key: 'db.services', icon: Sparkles },
    // Reportes y configuración son Premier/doctor; recepción no ve reportes (CU-05)
    ...(isDoctor ? [{ to: '/tablero/reportes', key: 'db.reports', icon: BarChart3 }] : []),
    ...(isDoctor ? [{ to: '/tablero/configuracion', key: 'db.settings', icon: Settings }] : []),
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
            <button className="grid h-9 w-9 place-items-center rounded-full text-navy-700 hover:bg-navy-50" aria-label="Notificaciones">
              <Bell className="h-5 w-5" />
            </button>
            <span
              className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-sm font-bold text-white"
              title={user?.name}
            >
              {user?.name?.[0] || 'F'}
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6">
          <Outlet />
        </main>

        <footer className="px-6 pb-4 text-center text-[11px] text-navy-400">
          {t('demo.badge')} · {t(`db.role.${user?.role}`)}
        </footer>
      </div>
    </div>
  )
}
