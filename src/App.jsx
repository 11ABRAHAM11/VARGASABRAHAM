import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SGVProvider } from './context/SGVContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Páginas públicas
import Login from './pages/Login';
import Registro from './pages/Registro';
import OlvidePassword from './pages/OlvidePassword'; // <-- IMPORTANTE
import ResetPassword from './pages/ResetPassword';   // <-- IMPORTANTE

// Páginas protegidas
import Prendas from './pages/Prendas';
import Conjuntos from './pages/Conjuntos';
import Planificador from './pages/Planificador';
import Asesoria from './pages/Asesoria';
import Favoritos from './pages/Favoritos';
import Estadisticas from './pages/Estadisticas';

function RutaProtegida({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function Layout({ children }) {
  const location = useLocation();
  const mostrarNavbar = location.pathname !== '/login' && 
                        location.pathname !== '/registro' && 
                        location.pathname !== '/olvide-password' && 
                        location.pathname !== '/reset-password';

  return (
    <>
      {mostrarNavbar && <Navbar />}
      {children}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SGVProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* Rutas Públicas */}
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/olvide-password" element={<OlvidePassword />} /> {/* <-- RUTA NUEVA */}
              <Route path="/reset-password" element={<ResetPassword />} />   {/* <-- RUTA NUEVA */}

              {/* Rutas Protegidas */}
              <Route path="/" element={<RutaProtegida><Prendas /></RutaProtegida>} />
              <Route path="/conjuntos" element={<RutaProtegida><Conjuntos /></RutaProtegida>} />
              <Route path="/planificador" element={<RutaProtegida><Planificador /></RutaProtegida>} />
              <Route path="/asesoria" element={<RutaProtegida><Asesoria /></RutaProtegida>} />
              <Route path="/favoritos" element={<RutaProtegida><Favoritos /></RutaProtegida>} />
              <Route path="/estadisticas" element={<RutaProtegida><Estadisticas /></RutaProtegida>} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </SGVProvider>
    </AuthProvider>
  );
}