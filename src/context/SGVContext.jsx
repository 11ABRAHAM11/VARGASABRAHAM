import { createContext, useContext, useEffect, useState } from 'react';

// 1. Importamos la URL base y le concatenamos la ruta de prendas
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/prendas`;

const SGVContext = createContext();

function leer(clave, inicial) {
  const guardado = localStorage.getItem(clave);
  if (guardado === null) return inicial;
  return JSON.parse(guardado);
}

export function SGVProvider({ children }) {
  const [prendas, setPrendas] = useState([]);
  
  // Conjuntos y otros siguen temporalmente en localStorage
  const [conjuntos, setConjuntos] = useState(() => leer('sgv_conjuntos', []));
  const [planificador, setPlanificador] = useState(() => leer('sgv_planificador', {}));
  const [historial, setHistorial] = useState(() => leer('sgv_historial', []));

  // 1. Cargar prendas desde MySQL al iniciar
  useEffect(() => {
    const cargarPrendas = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setPrendas(data);
      } catch (error) {
        console.error('Error al cargar prendas:', error);
      }
    };
    cargarPrendas();
  }, []);

  useEffect(() => {
    localStorage.setItem('sgv_conjuntos', JSON.stringify(conjuntos));
    localStorage.setItem('sgv_planificador', JSON.stringify(planificador));
    localStorage.setItem('sgv_historial', JSON.stringify(historial));
  }, [conjuntos, planificador, historial]);

  // 2. Agregar a la Base de Datos
  const agregarPrenda = async (prenda) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prenda)
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        console.error('Error del servidor:', errorData);
        alert('Hubo un error al guardar la imagen. Revisa la consola.');
        return;
      }

      const nueva = await res.json();
      setPrendas([...prendas, nueva]);
    } catch (error) {
      console.error('Error al guardar prenda:', error);
    }
  };

  // 3. Editar en la Base de Datos
  const editarPrenda = async (id, datos) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
      if (res.ok) {
        const prendasNuevas = prendas.map(p => p.id === id ? { ...p, ...datos } : p);
        setPrendas(prendasNuevas);
      }
    } catch (error) {
      console.error('Error al editar prenda:', error);
    }
  };

  // 4. Eliminar (Lógico) en la Base de Datos
  const eliminarPrenda = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPrendas(prendas.filter(p => p.id !== id));
        
        const conjuntosNuevos = conjuntos.map((c) => {
          if (c.prendas.includes(id)) {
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
    const conjuntosNuevos = conjuntos.map((c) => {
      if (c.id === id) return { ...c, favorito: !c.favorito };
      return c;
    });
    setConjuntos(conjuntosNuevos);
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