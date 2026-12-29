// Sitio público — 6 secciones (RF-CL-02), estilo editorial premium:
// titulares serif (Fraunces), acento dorado, hairlines, reveal con blur.

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../i18n'
import { CLINIC, SERVICES, DOCTORS, REVIEWS, INSURANCES, PAYMENT_METHODS } from '../../data/clinic'
import { ServiceIcon, WhatsAppGlyph, MapPin, Phone, Clock, ShieldCheck, CalendarCheck, ChevronRight } from '../../components/icons'
import Reveal from '../../components/Reveal'

// Imágenes del carrusel del hero (banco libre, sin personas identificables destacadas)
const HERO_IMAGES = [
  { src: '/hero.jpg', alt: 'Consultorio dental' },
  { src: '/hero-2.jpg', alt: 'Paciente sonriendo en el sillón' },
  { src: '/hero-3.jpg', alt: 'Selección de color para blanqueamiento' },
]

// Encabezado de sección: eyebrow en versalitas doradas + titular serif + hairline
function SectionTitle({ eyebrow, title, sub, dark = false }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${dark ? 'text-gold-300' : 'text-gold-600'}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-950'
        }`}
      >
        {title}
      </h2>
      <div className={`mx-auto mt-5 h-px w-20 ${dark ? 'bg-gradient-to-r from-transparent via-gold-300/70 to-transparent' : 'bg-gradient-to-r from-transparent via-gold-400 to-transparent'}`} />
      {sub && <p className={`mt-4 ${dark ? 'text-navy-200' : 'text-navy-600'}`}>{sub}</p>}
    </div>
  )
}

export default function Home() {
  const { t, lang } = useLang()
  const [doctorToBook, setDoctorToBook] = useState(null)
  const [heroIdx, setHeroIdx] = useState(0)
  const money = (n) => `$${Number(n).toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')}`

  // Carrusel del hero: 3 imágenes con crossfade cada 6 s
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_IMAGES.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-white">
      {/* 1 · Hero editorial: carrusel con crossfade, serif itálica y tarjeta de disponibilidad */}
      <section id="inicio" className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0">
          {HERO_IMAGES.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-[1200ms] sm:object-right ${
                i === heroIdx ? 'hero-ken opacity-100' : 'opacity-0'
              }`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 via-40% to-white/0 sm:from-white sm:via-navy-50/70 sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
          {/* Indicadores del carrusel */}
          <div className="absolute bottom-4 right-4 z-10 flex gap-1.5 sm:bottom-5 sm:right-6">
            {HERO_IMAGES.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setHeroIdx(i)}
                aria-label={`Imagen ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === heroIdx ? 'w-6 bg-gold-500' : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-600">{t('hero.eyebrow')}</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-navy-950 sm:text-6xl lg:text-[4.25rem]">
              {t('hero.title1')}
              <br />
              <em className="font-medium italic text-navy-800">{t('hero.title2')}</em>
            </h1>
            <div className="mt-6 h-px w-24 bg-gold-400" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-700">
              {t('hero.sub')} {t('hero.city.pre')}
              <span className="font-semibold text-navy-950">{t('hero.city')}</span>.
            </p>
            <Link
              to="/agendar"
              className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_20px_45px_-18px_rgba(16,26,61,0.6)] transition hover:bg-navy-800 hover:shadow-[0_24px_55px_-18px_rgba(16,26,61,0.65)]"
            >
              {t('cta.book')}
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Tarjeta flotante de disponibilidad (glass), sobre la foto */}
        <div className="absolute bottom-6 right-4 hidden rounded-2xl bg-white/85 p-4 pr-5 shadow-[0_18px_40px_-16px_rgba(16,26,61,0.35)] ring-1 ring-white/70 backdrop-blur-md sm:block">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600">{t('hero.next.title')}</p>
          <p className="mt-1 font-display text-lg font-semibold text-navy-950">
            {t('bk.today')} · 3:00 p.m.
          </p>
          <Link
            to="/agendar"
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-navy-700 underline-offset-4 transition hover:text-gold-600 hover:underline"
          >
            {t('hero.next.book')} <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </section>

      {/* Barra de beneficios: solo texto con icono, sin cajas */}
      <div className="border-b border-navy-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-5 sm:grid-cols-3 sm:gap-0">
          {[
            { icon: <CalendarCheck className="h-5 w-5" />, label: t('hero.f1') },
            { icon: <ShieldCheck className="h-5 w-5" />, label: t('hero.f2') },
            { icon: <WhatsAppGlyph className="h-5 w-5 text-gold-600" />, label: t('hero.f3') },
          ].map((f, i) => (
            <div
              key={f.label}
              className={`flex items-center justify-center gap-2.5 text-sm font-medium text-navy-800 ${i > 0 ? 'sm:border-l sm:border-navy-100' : ''}`}
            >
              <span className="text-gold-600">{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>
      </div>

      {/* 2 · Servicios: cuadrícula sin bordes, hover dorado */}
      <section id="servicios" className="scroll-mt-20 bg-surface-2 pt-14 pb-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow={t('services.eyebrow')} title={t('services.title')} sub={t('services.subtitle')} />
          <div className="thin-scroll -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
            {SERVICES.filter((s) => s.active !== false).map((s, i) => (
              <Reveal key={s.id} delay={(i % 4) * 80} className="w-[150px] shrink-0 snap-start md:w-auto">
                <div className="group h-full rounded-2xl bg-white p-5 text-center shadow-[0_1px_2px_rgba(16,26,61,0.05)] ring-1 ring-navy-100/60 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-20px_rgba(16,26,61,0.28)] hover:ring-gold-300/60 md:ring-0 md:hover:ring-1">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy-50 text-navy-600 transition duration-300 group-hover:bg-gold-100 group-hover:text-gold-600">
                    <ServiceIcon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold leading-tight text-navy-950">{s[lang]}</h3>
                  <p className="mt-1.5 text-xs text-navy-400">
                    {t('services.from')} <span className="font-semibold text-navy-800">{money(s.from)}</span>
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-medium text-navy-600 transition group-hover:bg-gold-100 group-hover:text-gold-600">
                    {s.duration} {t('services.min')}
                  </span>
                  <ul className="mt-3 space-y-1 border-t border-navy-50 pt-3 text-left text-xs text-navy-600">
                    {s.includes[lang].slice(0, 3).map((x) => (
                      <li key={x} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Profesionales: cards iguales, clicables con confirmación de agendado */}
      <section id="profesionales" className="scroll-mt-20 bg-surface-2 pb-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow={t('nav.professionals')} title={t('nav.professionals')} />
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {DOCTORS.map((d, i) => (
              <Reveal key={d.id} delay={i * 100}>
                <button
                  type="button"
                  onClick={() => setDoctorToBook(d)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white text-left shadow-[0_2px_12px_rgba(16,26,61,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-22px_rgba(16,26,61,0.3)]"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <img
                      src={d.photo}
                      alt={d.name}
                      className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 via-transparent to-transparent opacity-50 transition group-hover:opacity-25" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">{d.specialty[lang]}</p>
                    <p className="mt-1 font-display text-lg font-semibold leading-snug text-navy-950">{d.name}</p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-navy-600">{d.bio[lang]}</p>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 self-start rounded-full border border-gold-300/50 px-4 py-1.5 text-xs font-semibold text-navy-800 transition group-hover:border-gold-400 group-hover:bg-gold-100/60 group-hover:text-gold-600">
                      {t('doctors.bookWith')}
                      <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modal: ¿agendar con este doctor? */}
      {doctorToBook && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy-950/60 p-4 backdrop-blur-sm" onClick={() => setDoctorToBook(null)}>
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={doctorToBook.photo} alt="" className="mx-auto h-20 w-20 rounded-full object-cover object-top" />
            <p className="mt-3 font-display text-xl font-semibold text-navy-950">{doctorToBook.name}</p>
            <p className="text-sm text-gold-600">{doctorToBook.specialty[lang]}</p>
            <p className="mt-2 text-xs leading-relaxed text-navy-500">{doctorToBook.bio[lang]}</p>
            <p className="mt-3 text-sm font-medium text-navy-700">{t('doctors.askBooking')}</p>
            <div className="mt-5 flex gap-2.5">
              <button
                onClick={() => setDoctorToBook(null)}
                className="flex-1 rounded-full border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-navy-50"
              >
                {t('bk.back')}
              </button>
              <Link
                to={`/agendar?doctor=${doctorToBook.id}`}
                className="flex-1 rounded-full bg-navy-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                {t('cta.book')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 3 · Cómo funciona para pacientes de EE. UU. (sección oscura) */}
      <section className="relative overflow-hidden bg-navy-950 py-14 text-white">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow={t('us.eyebrow')} title={t('us.title')} sub={t('us.subtitle')} dark />
          <div className="relative grid gap-5 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-[46px] hidden h-px bg-white/15 md:block" />
            {[
              { icon: <CalendarCheck className="h-6 w-6" />, title: t('us.s1.title'), text: t('us.s1.text') },
              { icon: <WhatsAppGlyph className="h-6 w-6" />, title: t('us.s2.title'), text: t('us.s2.text') },
              { icon: <MapPin className="h-6 w-6" />, title: t('us.s3.title'), text: t('us.s3.text') },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="h-full rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:bg-white/[0.09] hover:ring-gold-300/40">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-gold-300 ring-1 ring-white/15">
                    {s.icon}
                  </span>
                  <span className="mt-4 inline-block rounded-full bg-gold-400/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                    {t('us.step')} 0{i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-200">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Reseñas de ejemplo (marcadas) */}
      <section className="bg-surface-2 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow={t('reviews.eyebrow')} title={t('reviews.title')} />
          <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
            ★ {t('reviews.note')}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 100}>
                <figure className="h-full rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(16,26,61,0.05)] ring-1 ring-navy-100/60 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-20px_rgba(16,26,61,0.25)] md:ring-0 md:hover:ring-1">
                  <span className="font-display text-5xl leading-none text-gold-300">“</span>
                  <blockquote className="mt-1 text-sm leading-relaxed text-navy-700">{r.text[lang]}”</blockquote>
                  <div className="mt-4 flex gap-0.5 text-gold-400">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span key={j} className={j < r.stars ? '' : 'text-navy-100'}>★</span>
                    ))}
                  </div>
                  <figcaption className="mt-4 flex items-center gap-3 border-t border-navy-50 pt-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-950 text-xs font-semibold text-gold-300">
                      {r.name[0]}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-950">{r.name}</p>
                      <p className="text-xs text-navy-400">{r.origin[lang]}</p>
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
          <SectionTitle eyebrow={t('insurance.eyebrow')} title={t('insurance.title')} sub={t('insurance.subtitle')} />
          <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
            <Reveal>
              <div>
                <div className="flex items-center gap-2.5 border-b border-navy-100 pb-3">
                  <ShieldCheck className="h-5 w-5 text-gold-600" />
                  <h3 className="font-display text-lg font-semibold text-navy-950">{t('insurance.ins')}</h3>
                </div>
                <ul className="mt-3 divide-y divide-navy-50 text-sm text-navy-700">
                  {INSURANCES.map((x) => (
                    <li key={x[lang]} className="flex items-center gap-2.5 py-2.5">
                      <span className="h-1 w-1 rounded-full bg-gold-400" />
                      {x[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div>
                <div className="flex items-center gap-2.5 border-b border-navy-100 pb-3">
                  <Phone className="h-5 w-5 text-gold-600" />
                  <h3 className="font-display text-lg font-semibold text-navy-950">{t('insurance.pay')}</h3>
                </div>
                <ul className="mt-3 divide-y divide-navy-50 text-sm text-navy-700">
                  {PAYMENT_METHODS.map((x) => (
                    <li key={x[lang]} className="flex items-center gap-2.5 py-2.5">
                      <span className="h-1 w-1 rounded-full bg-gold-400" />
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
          <SectionTitle eyebrow={t('contact.eyebrow')} title={t('contact.title')} />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-2">
              <Reveal>
                <div className="rounded-2xl bg-white p-6 shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
                  <div className="space-y-3.5 text-sm text-navy-700">
                    <p className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span><strong className="font-semibold text-navy-950">{t('contact.address')}:</strong> {CLINIC.address}</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span><strong className="font-semibold text-navy-950">{t('contact.phone')}:</strong> {CLINIC.phone}</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <WhatsAppGlyph className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span><strong className="font-semibold text-navy-950">{t('contact.whatsapp')}:</strong> {CLINIC.phone}</span>
                    </p>
                  </div>
                  <Link
                    to="/agendar"
                    className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
                  >
                    {t('contact.book')}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-2xl bg-white p-6 shadow-[0_2px_10px_rgba(16,26,61,0.06)]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-gold-600" />
                    <h3 className="font-display text-lg font-semibold text-navy-950">{t('contact.hours')}</h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-navy-700">
                    {CLINIC.hours.map((h) => (
                      <li key={h.day[lang]} className="flex items-center justify-between border-b border-dashed border-navy-100 pb-2.5 last:border-0 last:pb-0">
                        <span>{h.day[lang]}</span>
                        <span className="font-semibold text-navy-950">{h.time[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <Reveal delay={200} className="lg:col-span-3">
              <div className="overflow-hidden rounded-2xl shadow-[0_24px_45px_-20px_rgba(16,26,61,0.25)] ring-1 ring-navy-100/60">
                <iframe
                  title="Mapa"
                  src={CLINIC.mapEmbed}
                  className="h-[340px] w-full lg:h-full lg:min-h-[420px]"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
