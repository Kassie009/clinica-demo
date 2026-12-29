// Mensajes de WhatsApp ya escritos (enlace wa.me). El registro oficial de la
// cita vive siempre en el sistema; WhatsApp es el canal, no la agenda.

import { CLINIC, SERVICES } from '../data/clinic'
import { fromISODate } from './calendar'

export function waLink(text) {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`
}

/** Mensaje de confirmación de la cita: servicio, fecha, hora, doctor y clínica */
export function bookingMessage({ serviceId, date, time, name, doctorId }, lang) {
  const service = SERVICES.find((s) => s.id === serviceId)
  const sName = lang === 'en' ? service?.en : service?.es
  const fecha = fmtDate(date, lang)
  const clinicName = lang === 'en' ? CLINIC.name.en : CLINIC.name.es
  const doctor = DOCTOR_NAMES[doctorId]
  const withDoctor = doctor
    ? lang === 'en'
      ? ` with ${doctor.en}`
      : ` con ${doctor.es}`
    : ''
  if (lang === 'en') {
    return `Hello ${clinicName}, I just booked an appointment: ${sName}${withDoctor} on ${fecha} at ${fmtTime(time, 'en')}. — ${name}`
  }
  return `Hola ${clinicName}, acabo de agendar una cita: ${sName}${withDoctor} el ${fecha} a las ${fmtTime(time, 'es')}. — ${name}`
}

const DOCTOR_NAMES = {
  'dra-rivas': { es: 'la Dra. Rivas', en: 'Dr. Rivas' },
  'dr-molina': { es: 'el Dr. Molina', en: 'Dr. Molina' },
}

/** Recordatorio: sin datos clínicos, solo fecha, hora y clínica (CU-04) */
export function reminderMessage({ date, time }, lang) {
  const fecha = fmtDate(date, lang)
  const clinicName = lang === 'en' ? CLINIC.name.en : CLINIC.name.es
  if (lang === 'en') {
    return `Hello, this is a reminder of your appointment at ${clinicName} on ${fecha} at ${fmtTime(time, 'en')}. See you soon!`
  }
  return `Hola, le recordamos su cita en ${clinicName} el ${fecha} a las ${fmtTime(time, 'es')}. ¡Le esperamos!`
}

export function genericContactMessage(lang) {
  return lang === 'en'
    ? 'Hello, I would like information about the clinic.'
    : 'Hola, me gustaría recibir información de la clínica.'
}

export function fmtDate(iso, lang) {
  const d = fromISODate(iso)
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function fmtTime(hhmm, lang) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = lang === 'en' ? (h >= 12 ? 'PM' : 'AM') : (h >= 12 ? 'p.m.' : 'a.m.')
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}
