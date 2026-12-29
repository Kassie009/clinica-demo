// Store de citas y servicios de la demo. Persiste en localStorage para que
// una cita agendada en el sitio aparezca de inmediato en el tablero.

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SERVICES, REASONS } from '../data/clinic'
import { addDays, toISODate, isClinicOpen, fromISODate } from '../utils/calendar'

// v2: servicios individuales (resinas/extracción/endodoncia/urgencias) en lugar de "otros"
const KEY = 'onvexa_demo_state_v2'
const NAMES = ['María López', 'Carlos Méndez', 'Ana Torres', 'Daniel Ruiz', 'Sofía Herrera', 'Luis Cárdenas']

function seed() {
  const today = toISODate(new Date())
  // Si hoy es domingo se siembran las citas del lunes para que la demo siempre tenga datos.
  const day0 = isClinicOpen(today) ? today : addDays(today, 1)
  const base = [
    { serviceId: 'consulta', time: '09:00', status: 'confirmada', recordado: true, duration: 30, price: 350, name: NAMES[0], phone: '+52 633 111 1111', doctorId: 'dra-rivas' },
    { serviceId: 'limpieza', time: '10:00', status: 'confirmada', recordado: true, duration: 45, price: 650, name: NAMES[1], phone: '+52 633 222 2222', doctorId: 'dr-molina' },
    { serviceId: 'ortodoncia', time: '11:00', status: 'pendiente', recordado: false, duration: 60, price: 8500, name: NAMES[2], phone: '+52 633 333 3333', doctorId: 'dr-molina' },
    { serviceId: 'blanqueamiento', time: '12:00', status: 'pendiente', recordado: false, duration: 60, price: 2800, name: NAMES[3], phone: '+52 633 444 4444', doctorId: 'dra-rivas' },
    { serviceId: 'consulta', time: '16:00', status: 'confirmada', recordado: false, duration: 30, price: 350, name: NAMES[4], phone: '+52 633 555 5555', doctorId: 'dra-rivas' },
    { serviceId: 'limpieza', time: '10:30', status: 'confirmada', recordado: false, duration: 45, price: 650, name: NAMES[5], phone: '+52 633 666 6666', doctorId: 'dr-molina' },
  ]
  const appointments = base.map((b, i) => ({
    id: `seed-${i}`,
    date: i < 5 ? day0 : addDays(day0, 2),
    reason: REASONS.es[i % REASONS.es.length],
    consent: true,
    createdAt: Date.now() - (base.length - i) * 3600_000,
    ...b,
  }))
  // Una cancelada mañana para mostrar el estado y el hueco liberado
  appointments.push({
    id: 'seed-x',
    date: addDays(day0, 1),
    time: '11:00',
    serviceId: 'consulta',
    duration: 30,
    price: 350,
    status: 'cancelada',
    recordado: false,
    name: 'Pedro Ramírez',
    phone: '+52 633 777 7777',
    reason: REASONS.es[1],
    consent: true,
    doctorId: 'dra-rivas',
    createdAt: Date.now(),
  })
  // Visitas previas de María y Carlos: deja 2 pacientes recurrentes en los KPIs
  const prev = toISODate(new Date(Date.now() - 21 * 86400_000))
  appointments.push(
    {
      id: 'seed-h1',
      date: prev,
      time: '10:00',
      serviceId: 'limpieza',
      duration: 45,
      price: 650,
      status: 'completada',
      recordado: true,
      name: NAMES[0],
      phone: '+52 633 111 1111',
      reason: REASONS.es[3],
      consent: true,
      doctorId: 'dr-molina',
      createdAt: Date.now() - 21 * 86400_000,
    },
    {
      id: 'seed-h2',
      date: prev,
      time: '11:00',
      serviceId: 'resinas',
      duration: 45,
      price: 600,
      status: 'completada',
      recordado: true,
      name: NAMES[1],
      phone: '+52 633 222 2222',
      reason: REASONS.es[0],
      consent: true,
      doctorId: 'dra-rivas',
      createdAt: Date.now() - 21 * 86400_000,
    },
  )
  // Una no-asistida dentro de la semana actual (lunes) para el KPI
  const todayD = fromISODate(toISODate(new Date()))
  const monday = toISODate(new Date(todayD.getFullYear(), todayD.getMonth(), todayD.getDate() - (todayD.getDay() + 6) % 7))
  appointments.push({
    id: 'seed-h3',
    date: monday,
    time: '17:00',
    serviceId: 'consulta',
    duration: 30,
    price: 350,
    status: 'no_asistio',
    recordado: true,
    name: 'Raúl Sández',
    phone: '+52 633 888 8888',
    reason: REASONS.es[1],
    consent: true,
    doctorId: 'dra-rivas',
    createdAt: Date.now() - 4 * 86400_000,
  })
  return appointments
}

const StoreContext = createContext(null)

function load() {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    if (raw?.appointments && raw?.services) return raw
  } catch {
    /* ignore */
  }
  return null
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => load() || { appointments: seed(), services: SERVICES })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(() => {
    const api = {
      ...state,
      addAppointment(data) {
        const appt = {
          id: `ap-${Date.now()}`,
          status: 'pendiente',
          recordado: false,
          createdAt: Date.now(),
          duration: data.duration,
          price: data.price,
          ...data,
        }
        setState((st) => ({ ...st, appointments: [...st.appointments, appt] }))
        return appt
      },
      setStatus(id, status) {
        setState((st) => ({
          ...st,
          appointments: st.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
        }))
      },
      moveTo(id, date, time) {
        setState((st) => ({
          ...st,
          appointments: st.appointments.map((a) =>
            a.id === id ? { ...a, date, time, status: 'reprogramada' } : a,
          ),
        }))
      },
      markReminded(id) {
        setState((st) => ({
          ...st,
          appointments: st.appointments.map((a) => (a.id === id ? { ...a, recordado: true } : a)),
        }))
      },
      updateService(id, patch) {
        setState((st) => ({
          ...st,
          services: st.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        }))
      },
    }
    // Pacientes derivados de las citas: nombre, teléfono, consentimiento e historial de visitas
    api.patients = (() => {
      const map = new Map()
      for (const a of state.appointments) {
        const key = a.phone
        if (!map.has(key)) map.set(key, { name: a.name, phone: a.phone, consent: a.consent, visits: [] })
        const p = map.get(key)
        p.name = a.name || p.name
        p.consent = a.consent
        p.visits.push({ date: a.date, serviceId: a.serviceId, status: a.status, doctorId: a.doctorId })
      }
      return [...map.values()].map((p) => ({
        ...p,
        visits: p.visits.sort((x, y) => (x.date < y.date ? 1 : -1)),
      }))
    })()
    return api
  }, [state])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}
