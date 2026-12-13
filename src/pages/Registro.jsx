const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Registro() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const navigate = useNavigate();

  // Función para medir la fuerza visualmente
  const medirFuerza = (pass) => {
    let puntos = 0;
    if (pass.length >= 8) puntos++;
    if (/[A-Z]/.test(pass)) puntos++;
    if (/[0-9]/.test(pass)) puntos++;
    if (/[^A-Za-z0-9]/.test(pass)) puntos++;

    if (pass.length === 0) return { texto: '', color: 'black' };
    if (puntos <= 2) return { texto: 'Débil', color: '#d32f2f' }; // Rojo
    if (puntos === 3) return { texto: 'Intermedio', color: '#f57c00' }; // Naranja
    return { texto: 'Fuerte', color: '#388e3c' }; // Verde
  };

  const fuerza = medirFuerza(password);

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setExito('');

    try {
      const res = await fetch('/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        // Muestra el error del backend (Ej: "Contraseña débil...")
        setError(data.error);
        return;
      }

      setExito('¡Usuario registrado con éxito! Redirigiendo al Login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Crear Cuenta - SGV</h2>
      
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
      {exito && <p style={{ color: 'green', fontWeight: 'bold' }}>{exito}</p>}

      <form onSubmit={manejarSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <label>
          Nombre Completo:
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required style={{ width: '100%' }}/>
        </label>

        <label>
          Correo Electrónico:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%' }}/>
        </label>

        <label>
          Contraseña:
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%' }}/>
        </label>

        {/* Medidor de fuerza de contraseña */}
        {password && (
          <p style={{ margin: 0, fontSize: '0.9em' }}>
            Seguridad: <strong style={{ color: fuerza.color }}>{fuerza.texto}</strong>
          </p>
        )}

        <button type="submit" style={{ padding: '10px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Registrarse
        </button>
      </form>

      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        ¿Ya tienes cuenta? <Link to="/login">Inicia Sesión aquí</Link>
      </p>
    </div>
  );
}