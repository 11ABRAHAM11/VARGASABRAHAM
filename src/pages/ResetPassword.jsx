import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import '../auth.css';

// 1. La constante va DESPUÉS de los imports
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ResetPassword() {
  const [nuevaPassword, setNuevaPassword] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  const [searchParams] = useSearchParams();
  const token = searchParams.get('token'); 
  const navigate = useNavigate();

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setExito('');

    if (!token) {
      return setError('No se encontró un token válido en la URL. Solicita un nuevo enlace.');
    }

    try {
      // 2. Usamos API_URL
      const res = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, nuevaPassword })
      });

      const data = await res.json();

      if (!res.ok) {
        return setError(data.error);
      }

      setExito('¡Contraseña actualizada con éxito! Redirigiendo al login...');
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Nueva Contraseña</h2>

        {error && <div className="auth-error">{error}</div>}
        {exito && <div className="auth-exito">{exito}</div>}

        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
          Ingresa tu nueva contraseña. Recuerda usar mayúsculas, números y símbolos para que sea segura.
        </p>

        <form className="auth-form" onSubmit={manejarSubmit}>
          <label>
            Nueva Contraseña
            <input
              type="password"
              value={nuevaPassword}
              onChange={(e) => setNuevaPassword(e.target.value)}
              required
              placeholder="Ej: Segura123!"
            />
          </label>

          <button type="submit" className="auth-btn">
            Guardar Contraseña
          </button>
        </form>

        <div className="auth-link-text">
          <Link to="/login">Volver al Login</Link>
        </div>
      </div>
    </div>
  );
}