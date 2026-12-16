import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/prendas`;

const SGVContext = createContext();

function leer(clave, inicial) {
  const guardado = localStorage.getItem(clave);
  if (guardado === null) return inicial;
  return JSON.parse(guardado);
}

export function SGVProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [prendas, setPrendas] = useState([]);

  const [conjuntos, setConjuntos] = useState(() => leer('sgv_conjuntos', []));
  const [planificador, setPlanificador] = useState(() => leer('sgv_planificador', {}));
  const [historial, setHistorial] = useState(() => leer('sgv_historial', []));

  // 1. Cargar prendas del usuario logueado
  useEffect(() => {
    if (!isAuthenticated) {
      setPrendas([]);
      return;
    }

    const cargarPrendas = async () => {
      try {
        const res = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return;
        const data = await res.json();
        setPrendas(data);
      } catch (error) {
        console.error('Error al cargar prendas:', error);
      }
    };

    cargarPrendas();
  }, [token, isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('sgv_conjuntos', JSON.stringify(conjuntos));
    localStorage.setItem('sgv_planificador', JSON.stringify(planificador));
    localStorage.setItem('sgv_historial', JSON.stringify(historial));
  }, [conjuntos, planificador, historial]);

  // 2. Agregar prenda al usuario logueado
  const agregarPrenda = async (prenda) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(prenda)
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error('Error del servidor:', errorData);
        return;
      }

      const nueva = await res.json();
      setPrendas([...prendas, nueva]);
    } catch (error) {
      console.error('Error al guardar prenda:', error);
    }
  };

  // 3. Editar prenda
  const editarPrenda = async (id, datos) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(datos)
      });
      if (res.ok) {
        setPrendas(prendas.map(p => (p.id === id ? { ...p, ...datos } : p)));
      }
    } catch (error) {
      console.error('Error al editar prenda:', error);
    }
  };

  // 4. Eliminación lógica
  const eliminarPrenda = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setPrendas(prendas.filter(p => p.id !== id));

        const conjuntosNuevos = conjuntos.map((c) => {
          if (c.prendas && c.prendas.includes(id)) {
            return { ...c, completo: false, faltantes: [...c.faltantes, 'Prenda eliminada'] };
          }
          return c;
        });
        setConjuntos(conjuntosNuevos);
      }
    } catch (error) {
      console.error('Error al eliminar prenda:', error);
    }
  };

  const alternarFavorito = (id) => {
    setConjuntos(conjuntos.map(c => (c.id === id ? { ...c, favorito: !c.favorito } : c)));
  };

  return (
    <SGVContext.Provider
      value={{
        prendas, agregarPrenda, editarPrenda, eliminarPrenda,
        conjuntos, setConjuntos, alternarFavorito,
        planificador, setPlanificador,
        historial, setHistorial,
      }}
    >
      {children}
    </SGVContext.Provider>
  );
}

export function useSGV() {
  return useContext(SGVContext);
}