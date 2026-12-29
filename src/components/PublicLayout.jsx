// Layout del sitio público: franja de demo + header con nav e idioma + footer.
// Botón de WhatsApp visible en todo el sitio (RF-CL-05) y todo responsive (RF-CL-06).

import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'
import { LanguageSwitch } from '../i18n'
import { Logo, ToothIcon } from './Logo'
import { WhatsAppGlyph } from './icons'
import { waLink, genericContactMessage } from '../utils/whatsapp'
import { CLINIC } from '../data/clinic'

const NAV = [
  { to: '/', key: 'nav.home' },
  { to: '/#servicios', key: 'nav.services', hash: true },
  { to: '/#profesionales', key: 'nav.professionals', hash: true },
  { to: '/#contacto', key: 'nav.contact', hash: true },
]

function scrollToHash() {
  const { hash } = window.location
  if (hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    window.scrollTo({ top: 0 })
  }
}

export default function PublicLayout() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(scrollToHash, [location])

  // Barra de progreso de lectura + sombra del header al hacer scroll
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? h.scrollTop / max : 0)
      setScrolled(h.scrollTop > 8)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItem = (item, cls) =>
    item.hash ? (
      <Link key={item.key} to={item.to} className={cls} onClick={() => setOpen(false)}>
        {t(item.key)}
      </Link>
    ) : (
      <NavLink key={item.key} to={item.to} end className={cls} onClick={() => setOpen(false)}>
        {t(item.key)}
      </NavLink>
    )

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Progreso de lectura */}
      <div
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold-400 to-gold-500"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Demo marcada visiblemente (regla de demo de Onvexa) */}
      <div className="bg-navy-950 px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.08em] text-navy-200/90 sm:text-xs">
        {t('demo.badge')}
      </div>

      <header
        className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'border-navy-100 shadow-[0_10px_30px_-18px_rgba(16,26,61,0.35)]' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" aria-label={t('brand.name')}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-navy-800 md:flex">
            {NAV.map((item) =>
              navItem(item, 'nav-link transition hover:text-navy-950'),
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitch />
            <Link
              to="/agendar"
              className="hidden rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-12px_rgba(16,26,61,0.55)] transition hover:bg-navy-800 sm:block"
            >
              {t('cta.book')}
            </Link>
            <button
              className="grid h-9 w-9 place-items-center rounded-lg text-navy-900 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menú"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-navy-100 px-4 py-3 text-sm font-medium text-navy-800 md:hidden">
            {NAV.map((item) => navItem(item, 'rounded-lg px-3 py-2 hover:bg-navy-50'))}
            <Link
              to="/agendar"
              className="mt-1 rounded-full bg-navy-900 px-4 py-2 text-center font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              {t('cta.book')}
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy-950 text-navy-200">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 text-sm md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo light />
            <p className="max-w-xs leading-relaxed text-navy-300">{CLINIC.city}</p>
            <p className="text-navy-300">{CLINIC.phone}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">{t('nav.services')}</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link to="/agendar" className="transition hover:text-gold-300">{t('cta.book')}</Link></li>
              <li><Link to="/#servicios" className="transition hover:text-gold-300">{t('services.title')}</Link></li>
              <li><Link to="/#profesionales" className="transition hover:text-gold-300">{t('nav.professionals')}</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">{t('contact.title')}</p>
            <ul className="mt-4 space-y-2.5 text-navy-300">
              <li>{CLINIC.phone}</li>
              <li>{CLINIC.email}</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">{t('footer.privacy')}</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link to="/aviso-privacidad" className="transition hover:text-gold-300">{t('footer.privacy')}</Link></li>
              <li><Link to="/tablero/login" className="transition hover:text-gold-300">{t('footer.board')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-navy-300/80">
          © {new Date().getFullYear()} {t('brand.name')} · {t('footer.demo')} · {t('footer.rights')}
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a
        href={waLink(genericContactMessage(lang))}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.55)] transition hover:brightness-105 md:bottom-6"
        aria-label="WhatsApp"
      >
        <WhatsAppGlyph className="h-5 w-5" />
        <span className="hidden sm:inline">{t('wa.float')}</span>
      </a>

      {/* Barra inferior móvil */}
      <nav className="sticky bottom-0 z-40 grid grid-cols-4 border-t border-navy-100 bg-white md:hidden">
        <BottomLink to="/" icon={<ToothIcon className="h-5 w-5" />} label={t('nav.home')} />
        <BottomLink to="/#servicios" icon={<ToothIcon className="h-5 w-5" />} label={t('nav.services')} hash />
        <BottomLink to="/agendar" icon={<CalendarGlyph />} label={t('db.agenda')} />
        <BottomLink to="/#contacto" icon={<MailGlyph />} label={t('nav.contact')} hash />
      </nav>
    </div>
  )
}

function BottomLink({ to, icon, label, hash }) {
  if (hash)
    return (
      <Link to={to} className="flex flex-col items-center gap-0.5 py-2 text-xs font-medium text-navy-800">
        {icon}
        {label}
      </Link>
    )
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex flex-col items-center gap-0.5 py-2 text-xs font-medium ${
          isActive ? 'text-navy-800' : 'text-navy-400'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  )
}

const CalendarGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>
)
const MailGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
