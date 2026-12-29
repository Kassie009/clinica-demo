// Sesión del tablero. Demo: correo y contraseña contra cuentas ficticias.
// El paciente nunca tiene cuenta; el tablero es solo del personal (RF-CL-24).

import { createContext, useContext, useMemo, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { DEMO_ACCOUNTS } from '../data/clinic'

const KEY = 'onvexa_demo_session'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (typeof sessionStorage === 'undefined') return null
    try {
      return JSON.parse(sessionStorage.getItem(KEY)) || null
    } catch {
      return null
    }
  })

  const value = useMemo(
    () => ({
      user,
      login(email, password) {
        const match = Object.values(DEMO_ACCOUNTS).find(
          (a) => a.email === email.trim().toLowerCase() && a.password === password,
        )
        if (!match) return false
        // doctorId: en un despliegue Premier filtra la agenda por doctor
        const u = { email: match.email, role: match.role, name: match.name, doctorId: match.doctorId || null }
        setUser(u)
        sessionStorage.setItem(KEY, JSON.stringify(u))
        return true
      },
      logout() {
        setUser(null)
        sessionStorage.removeItem(KEY)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}

/** Ruta protegida: sin sesión el tablero vuelve al acceso sin mostrar datos */
export function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/tablero/login" state={{ from: location }} replace />
  return children
}
