import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../auth.css';

// 1. La constante va DESPUÉS de los imports
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function OlvidePassword() {
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setMensaje(''); setError('');

    try {
      // 2. Usamos API_URL
      const res = await fetch(`${API_URL}/api/auth/olvide-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (!res.ok) return setError(data.error);
      setMensaje(data.mensaje);

    } catch (err) {
      setError('Error de conexión');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Recuperar Cuenta</h2>
        {error && <div className="auth-error">{error}</div>}
        {mensaje && <div className="auth-exito">{mensaje}</div>}

        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
          Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña.
        </p>

        <form className="auth-form" onSubmit={manejarSubmit}>
          <label>
            Correo Electrónico
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <button type="submit" className="auth-btn">Enviar enlace</button>
        </form>

        <div className="auth-link-text">
          <Link to="/login">Volver al Login</Link>
        </div>
      </div>
    </div>
  );
}