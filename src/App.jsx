import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { EquipoProvider } from './context/EquipoContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Landing from './pages/Landing'
import Plantilla from './pages/Plantilla'
import PizarraTactica from './pages/PizarraTactica'
import Entrenamientos from './pages/Entrenamientos'
import Estadisticas from './pages/Estadisticas'
import IaCoach from './pages/IaCoach'

function App() {
  return (
    <EquipoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="plantilla" element={<Plantilla />} />
            <Route path="pizarra-tactica" element={<PizarraTactica />} />
            <Route path="entrenamientos" element={<Entrenamientos />} />
            <Route path="estadisticas" element={<Estadisticas />} />
            <Route path="ia-coach" element={<IaCoach />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </EquipoProvider>
  )
}

export default App
