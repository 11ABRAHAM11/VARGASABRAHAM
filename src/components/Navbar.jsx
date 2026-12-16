const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const manejarLogout = () => {
    logout(); // Borra el token del localStorage
    navigate('/login'); // Redirige al login
  };

  return (
    <header className="navbar">
      <span className="marca">SGV</span>
      <nav>
        <NavLink to="/" end className="enlace">Prendas</NavLink>
        <NavLink to="/conjuntos" className="enlace">Conjuntos</NavLink>
        <NavLink to="/planificador" className="enlace">Planificador</NavLink>
        <NavLink to="/asesoria" className="enlace">Asesoría</NavLink>
        <NavLink to="/favoritos" className="enlace">Favoritos</NavLink>
        <NavLink to="/estadisticas" className="enlace">Estadísticas</NavLink>
        
        {/* Botón de Cerrar Sesión */}
        <button 
          onClick={manejarLogout} 
          className="enlace" 
          style={{ 
            background: 'transparent', 
            border: 'none', 
            cursor: 'pointer', 
            color: '#9745a9', // Color morado para indicar salida
            fontWeight: 'bold',
            marginLeft: '10px'
          }}
        >
          Cerrar Sesión
        </button>
      </nav>
    </header>
  );
}