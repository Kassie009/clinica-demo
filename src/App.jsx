import { Route, Routes, Navigate } from 'react-router-dom'
import PublicLayout from './components/PublicLayout'
import Home from './pages/public/Home'
import Booking from './pages/public/Booking'
import Privacy from './pages/public/Privacy'
import Login from './pages/dashboard/Login'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import Agenda from './pages/dashboard/Agenda'
import Pacientes from './pages/dashboard/Pacientes'
import ServiciosPage from './pages/dashboard/Servicios'
import Configuracion from './pages/dashboard/Configuracion'
import Reportes from './pages/dashboard/Reportes'
import { RequireAuth } from './store/AuthStore'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/agendar" element={<Booking />} />
        <Route path="/aviso-privacidad" element={<Privacy />} />
      </Route>

      <Route path="/tablero/login" element={<Login />} />
      <Route
        path="/tablero"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Agenda />} />
        <Route path="pacientes" element={<Pacientes />} />
        <Route path="servicios" element={<ServiciosPage />} />
        <Route path="configuracion" element={<Configuracion />} />
        <Route path="reportes" element={<Reportes />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
