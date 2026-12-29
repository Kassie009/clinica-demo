// Sitio público — 6 secciones (RF-CL-02): inicio, servicios con precio desde,
// cómo funciona para pacientes de EE. UU., reseñas de ejemplo, seguros y formas
// de pago, y contacto con mapa y horarios.

import { Link } from 'react-router-dom'
import { useLang } from '../../i18n'
import { CLINIC, SERVICES, DOCTORS, REVIEWS, INSURANCES, PAYMENT_METHODS } from '../../data/clinic'
import { ServiceIcon, WhatsAppGlyph, MapPin, Phone, Clock, ShieldCheck, CalendarCheck, ChevronRight } from '../../components/icons'
import Reveal from '../../components/Reveal'

function SectionTitle({ title, sub }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center">
      <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">{title}</h2>
      <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-navy-800" />
      {sub && <p className="mt-3 text-navy-600">{sub}</p>}
    </div>
  )
}

export default function Home() {
  const { t, lang } = useLang()
  const money = (n) => `$${Number(n).toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')}`

  return (
    <div className="bg-white">
      {/* 1 · Inicio / Hero: foto de fondo con degradado, texto a la izquierda */}
      <section id="inicio" className="relative overflow-hidden bg-navy-50">
        <div className="absolute inset-0">
          <img
            src="/hero.jpg"
            alt="Consultorio dental"
            className="h-full w-full object-cover object-[70%_center] sm:object-right"
            loading="eager"
          />
          {/* Degradado solo sobre la zona del texto; la foto se ve limpia a la derecha */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 via-45% to-white/0 sm:from-navy-50 sm:via-navy-50/60 sm:to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24 lg:py-28">
          <div className="max-w-lg">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl">
              {t('hero.title1')}
              <br />
              {t('hero.title2')}
            </h1>
            <p className="mt-4 max-w-md text-lg text-navy-700">
              {t('hero.sub')} {t('hero.city.pre')}
              <span className="font-semibold text-navy-600">{t('hero.city')}</span>.
            </p>
            <Link
              to="/agendar"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-semibold text-white shadow-lg shadow-navy-900/25 transition hover:bg-navy-700"
            >
              {t('cta.book')} <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Barra de beneficios */}
      <div className="border-y border-navy-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-4 sm:grid-cols-3 sm:gap-0 sm:py-5">
          {[
            { icon: <CalendarCheck className="h-5 w-5" />, label: t('hero.f1') },
            { icon: <ShieldCheck className="h-5 w-5" />, label: t('hero.f2') },
            { icon: <WhatsAppGlyph className="h-5 w-5" />, label: t('hero.f3') },
          ].map((f, i) => (
            <div
              key={f.label}
              className={`flex items-center justify-center gap-2.5 text-sm font-semibold text-navy-800 ${i > 0 ? 'sm:border-l sm:border-navy-100' : ''}`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-700">{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>
      </div>

      {/* 2 · Servicios: carrusel con duración y precio desde (RF-CL-03) */}
      <section id="servicios" className="scroll-mt-20 bg-surface-2 pt-14 pb-12">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={t('services.title')} sub={t('services.subtitle')} />
          {/* Carrusel de servicios: tarjetas compactas, solo informativas */}
          <div className="thin-scroll -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
            {SERVICES.filter((s) => s.active !== false).map((s, i) => (
              <Reveal key={s.id} delay={i * 70} className="w-[150px] shrink-0 snap-start md:w-auto">
                <div className="h-full rounded-2xl border border-navy-50 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy-50 text-navy-600 transition hover:scale-105">
                  <ServiceIcon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-3 text-sm font-bold leading-tight text-navy-900">{s[lang]}</h3>
                <p className="mt-1 text-xs text-navy-500">
                  {t('services.from')} <span className="font-bold text-navy-800">{money(s.from)}</span>
                </p>
                <span className="mt-2 inline-block rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy-600">
                  {s.duration} {t('services.min')}
                </span>
                <ul className="mt-3 space-y-1 border-t border-navy-50 pt-3 text-left text-xs text-navy-600">
                  {s.includes[lang].slice(0, 3).map((x) => (
                    <li key={x} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-navy-600/60" />
                      {x}
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-navy-400 md:hidden">← →</p>
        </div>
      </section>

      {/* Profesionales: mismo fondo que servicios para que fluya como una sola sección */}
      <section id="profesionales" className="scroll-mt-20 bg-surface-2 pb-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={t('nav.professionals')} />
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {DOCTORS.map((d, i) => (
              <Reveal key={d.id} delay={i * 100}>
              <div className="flex overflow-hidden rounded-2xl border border-navy-50 bg-white shadow-sm">
                <img
                  src={d.photo}
                  alt={d.name}
                  className="h-auto w-28 shrink-0 object-cover object-top sm:w-36"
                  loading="lazy"
                />
                <div className="flex flex-col justify-center p-5">
                  <p className="font-bold text-navy-900">{d.name}</p>
                  <p className="mt-0.5 text-sm text-navy-600">{d.specialty[lang]}</p>
                  <p className="mt-2 text-xs text-navy-400">{d.license[lang]}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Cómo funciona para pacientes de EE. UU. */}
      <section className="bg-navy-950 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t('us.title')}</h2>
            <p className="mt-3 text-navy-200">{t('us.subtitle')}</p>
          </div>
          <div className="relative grid gap-5 md:grid-cols-3">
            {/* Línea conectora entre pasos (escritorio) */}
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-[46px] hidden h-px bg-white/15 md:block" />
            {[
              { icon: <CalendarCheck className="h-6 w-6" />, title: t('us.s1.title'), text: t('us.s1.text') },
              { icon: <WhatsAppGlyph className="h-6 w-6" />, title: t('us.s2.title'), text: t('us.s2.text') },
              { icon: <MapPin className="h-6 w-6" />, title: t('us.s3.title'), text: t('us.s3.text') },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="h-full rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-xl bg-navy-800 text-white ring-1 ring-white/20">
                    {s.icon}
                  </span>
                  <span className="mt-4 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-navy-200">
                    {t('us.step')} 0{i + 1}
                  </span>
                  <h3 className="mt-2 font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-navy-200">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Reseñas de ejemplo (marcadas) */}
      <section className="bg-surface-2 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={t('reviews.title')} />
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-wide text-amber-600">
            ★ {t('reviews.note')}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 100}>
                <figure className="h-full rounded-2xl border border-navy-50 bg-white p-5 shadow-sm">
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span key={j} className={j < r.stars ? '' : 'text-navy-200'}>★</span>
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm text-navy-700">“{r.text[lang]}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-100 text-sm font-bold text-navy-700">
                      {r.name[0]}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{r.name}</p>
                      <p className="text-xs text-navy-500">{r.origin[lang]}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Seguros y formas de pago */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={t('insurance.title')} sub={t('insurance.subtitle')} />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
            <div className="h-full rounded-2xl border border-navy-50 bg-surface-2 p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-navy-700" />
                <h3 className="font-bold text-navy-900">{t('insurance.ins')}</h3>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-navy-700 sm:grid-cols-2">
                {INSURANCES.map((x) => (
                  <li key={x[lang]} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-navy-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-navy-600" />
                    {x[lang]}
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
            <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-navy-50 bg-surface-2 p-6">
              <div className="flex items-center gap-2.5">
                <Phone className="h-5 w-5 text-navy-700" />
                <h3 className="font-bold text-navy-900">{t('insurance.pay')}</h3>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-navy-700 sm:grid-cols-2">
                {PAYMENT_METHODS.map((x) => (
                  <li key={x[lang]} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-navy-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-navy-600" />
                    {x[lang]}
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6 · Contacto con mapa y horarios */}
      <section id="contacto" className="scroll-mt-20 bg-surface-2 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={t('contact.title')} />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <div className="space-y-3 text-sm text-navy-700">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
                    <span><strong className="text-navy-900">{t('contact.address')}:</strong> {CLINIC.address}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
                    <span><strong className="text-navy-900">{t('contact.phone')}:</strong> {CLINIC.phone}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <WhatsAppGlyph className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                    <span><strong className="text-navy-900">{t('contact.whatsapp')}:</strong> {CLINIC.phone}</span>
                  </p>
                </div>
                <Link
                  to="/agendar"
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
                >
                  {t('contact.book')}
                </Link>
              </div>
              <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-navy-700" />
                  <h3 className="font-bold text-navy-900">{t('contact.hours')}</h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-navy-700">
                  {CLINIC.hours.map((h) => (
                    <li key={h.day[lang]} className="flex items-center justify-between border-b border-navy-50 pb-2 last:border-0">
                      <span>{h.day[lang]}</span>
                      <span className="font-semibold text-navy-900">{h.time[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-sm lg:col-span-3">
              <iframe
                title="Mapa"
                src={CLINIC.mapEmbed}
                className="h-[340px] w-full lg:h-full lg:min-h-[420px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
