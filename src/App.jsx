import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { EquipoProvider } from './context/EquipoContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Plantilla from './pages/Plantilla'
import PizarraTactica from './pages/PizarraTactica'
import Entrenamientos from './pages/Entrenamientos'
import Estadisticas from './pages/Estadisticas'

function App() {
  return (
    <EquipoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="plantilla" element={<Plantilla />} />
            <Route path="pizarra-tactica" element={<PizarraTactica />} />
            <Route path="entrenamientos" element={<Entrenamientos />} />
            <Route path="estadisticas" element={<Estadisticas />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </EquipoProvider>
  )
}

export default App