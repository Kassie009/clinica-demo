import { Sparkles, Plus, Stethoscope, Phone, MapPin, Clock, CalendarCheck, ShieldCheck, MessageCircle, ChevronRight, Lock, X, Droplets, Activity, Siren } from 'lucide-react'
import { ToothIcon } from './Logo'

// Diente en versión line-art (trazo), para tarjetas de servicios
export function ToothOutline({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2.4c-2.1 0-2.9.9-4.3.9-1.7 0-3.4 1.3-3.4 4.1 0 2.1.8 3.5 1.4 5.1.7 1.8 1.1 3.7 1.3 6.1.1 1.5 1 2.6 2 2.6 1.7 0 1.8-2.5 2.1-4.7.2-1.1.5-1.7 1-1.7s.8.6 1 1.7c.3 2.2.4 4.7 2.1 4.7 1 0 1.9-1.1 2-2.6.2-2.4.6-4.3 1.3-6.1.6-1.6 1.4-3 1.4-5.1 0-2.8-1.7-4.1-3.4-4.1-1.4 0-2.2-.9-4.4-.9z" />
    </svg>
  )
}

// Cepillo dental (limpieza)
export function BrushIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 20.5l8.2-8.2" />
      <path d="M11 11.6l2.7-2.7 4.4 4.4-2.7 2.7a1.4 1.4 0 0 1-2 0l-2.4-2.4a1.4 1.4 0 0 1 0-2z" />
      <path d="M13.3 9.9l.9.9M15 8.2l.9.9M16.7 6.5l.9.9" />
    </svg>
  )
}

const MAP = {
  tooth: (p) => <ToothOutline {...p} />,
  brush: (p) => <BrushIcon {...p} />,
  braces: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={p.className}>
      <path d="M4 9a8 8 0 0 1 16 0" />
      <path d="M4 9v3M20 9v3" />
      <rect x="6.5" y="10.5" width="3.4" height="3" rx="0.8" />
      <rect x="10.4" y="11" width="3.4" height="3" rx="0.8" />
      <rect x="14.3" y="10.5" width="3.4" height="3" rx="0.8" />
      <path d="M7 14.5c1.6 1.6 3.3 2.5 5 2.5s3.4-.9 5-2.5" />
    </svg>
  ),
  sparkle: (p) => <Sparkles {...p} strokeWidth={2} />,
  plus: (p) => <Plus {...p} strokeWidth={2.4} />,
  stethoscope: (p) => <Stethoscope {...p} strokeWidth={2.2} />,
  // Resinas: gotas de material
  drop: (p) => <Droplets {...p} strokeWidth={2} />,
  // Extracción simple: diente con flecha hacia afuera
  pull: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden="true">
      <path d="M9.5 4.6c-1.7 0-2.3.7-3.4.7-1.3 0-2.7 1-2.7 3.2 0 1.6.6 2.8 1.1 4 .5 1.4.9 2.9 1 4.8.1 1.2.8 2 1.6 2 1.3 0 1.4-2 1.6-3.7.2-.9.4-1.3.8-1.3s.6.4.8 1.3c.2 1.7.3 3.7 1.6 3.7.8 0 1.5-.8 1.6-2 .1-1.9.5-3.4 1-4.8.5-1.2 1.1-2.4 1.1-4 0-2.2-1.4-3.2-2.7-3.2-1.1 0-1.7-.7-3.4-.7z" />
      <path d="M15.5 8.5l4-4m0 0h-3.2m3.2 0v3.2" />
    </svg>
  ),
  // Endodoncia: pulso (conducto/nervio)
  nerve: (p) => <Activity {...p} strokeWidth={2} />,
  // Urgencias
  siren: (p) => <Siren {...p} strokeWidth={2} />,
}

export function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Comp = MAP[name] || MAP.tooth
  return Comp({ className })
}

export {
  Sparkles, Plus, Stethoscope, Phone, MapPin, Clock, CalendarCheck, ShieldCheck,
  MessageCircle, ChevronRight, Lock, X,
}

export function WhatsAppGlyph({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}
