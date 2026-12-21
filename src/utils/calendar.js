// Cálculo de huecos disponibles: duración del servicio + horario + citas existentes (CU-06, RF-CL-09)

import { SCHEDULE } from '../data/clinic'

export function toISODate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(iso, n) {
  const d = fromISODate(iso)
  d.setDate(d.getDate() + n)
  return toISODate(d)
}

export function isClinicOpen(iso) {
  return (SCHEDULE[fromISODate(iso).getDay()] || []).length > 0
}

export function minutesToHHMM(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/**
 * Devuelve los horarios libres de un día para un servicio.
 * Solo se ofrecen huecos libres; un hueco ocupado no aparece (RF-CL-09).
 * @param {string} iso fecha YYYY-MM-DD
 * @param {number} duration duración del servicio en minutos
 * @param {Array} appointments citas existentes
 * @param {string} excludeId id de cita a ignorar (al reprogramar)
 */
export function freeSlots(iso, duration, appointments, excludeId = null) {
  const sessions = SCHEDULE[fromISODate(iso).getDay()] || []
  if (!sessions.length) return []

  const busy = appointments
    .filter((a) => a.date === iso && a.id !== excludeId && a.status !== 'cancelada')
    .map((a) => [toMinutes(a.time), toMinutes(a.time) + serviceDurationOf(a)])

  const slots = []
  for (const [start, end] of sessions) {
    for (let t = start; t + duration <= end; t += 30) {
      const overlaps = busy.some(([b0, b1]) => t < b1 && t + duration > b0)
      if (!overlaps) slots.push(minutesToHHMM(t))
    }
  }
  return slots
}

function serviceDurationOf(appt) {
  return appt.duration || 30
}

/** Siguientes días abiertos a partir de hoy, para el selector de fecha */
export function nextOpenDays(count = 14) {
  const out = []
  let iso = toISODate(new Date())
  for (let i = 0; i < 60 && out.length < count; i++) {
    if (isClinicOpen(iso)) out.push(iso)
    iso = addDays(iso, 1)
  }
  return out
}
