import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom'; 
import '../auth.css';

// Esta es la URL de tu backend en Render
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaTexto, setCaptchaTexto] = useState('');
  const [captchaImg, setCaptchaImg] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const cargarCaptcha = async () => {
    try {
      // 1. Usamos API_URL y agregamos credentials: 'include'
      const res = await fetch(`${API_URL}/api/auth/captcha`, {
        credentials: 'include' 
      });
      const svgText = await res.text();
      setCaptchaImg(svgText);
    } catch (err) {
      console.error('Error cargando captcha', err);
    }
  };

  useEffect(() => {
    cargarCaptcha();
  }, []);

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // 2. Usamos API_URL y agregamos credentials: 'include'
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, captchaTexto })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        cargarCaptcha();
        setCaptchaTexto('');
        return;
      }

      login(data.token, data.rol);
      navigate('/prendas');

    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>SGV - Iniciar Sesión</h2>
        
        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={manejarSubmit}>
          <label>
            Correo Electrónico
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>

          <label>
            CAPTCHA
            <div className="captcha-box" dangerouslySetInnerHTML={{ __html: captchaImg }} />
            <input type="text" value={captchaTexto} onChange={(e) => setCaptchaTexto(e.target.value)} required placeholder="Escribe las letras aquí" />
          </label>

          <button type="submit" className="auth-btn">
            Ingresar al Sistema
          </button>
        </form>

        <div className="auth-link-text">
          ¿No tienes una cuenta? <Link to="/registro">Regístrate aquí</Link>
        </div>
        
        <div className="auth-link-text" style={{ marginTop: '10px' }}>
          <Link to="/olvide-password">¿Olvidaste tu contraseña?</Link>
        </div>

      </div>
    </div>
  );
}