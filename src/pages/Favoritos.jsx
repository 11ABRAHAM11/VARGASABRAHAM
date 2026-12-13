import { useState } from 'react';
import { useSGV } from '../context/SGVContext';

export default function Favoritos() {
  const { conjuntos, alternarFavorito, historial, setHistorial } = useSGV();

  const [idConjunto, setIdConjunto] = useState('');
  const [fecha, setFecha] = useState('');

  const favoritos = conjuntos.filter((c) => c.favorito);
  const disponibles = conjuntos.filter((c) => c.completo && !c.descartado);

  const registrarUso = (e) => {
    e.preventDefault();
    const conjunto = conjuntos.find((c) => c.id === Number(idConjunto));

    const nuevoRegistro = {
      id: Date.now(),
      conjuntoId: conjunto.id,
      nombre: conjunto.nombre,
      estilo: conjunto.estilo,
      prendas: conjunto.prendas,
      fecha: fecha,
    };
    setHistorial(historial.concat([nuevoRegistro]));

    setIdConjunto('');
    setFecha('');
  };

  const eliminarRegistro = (id) => {
    setHistorial(historial.filter((h) => h.id !== id));
  };

  let mensajeFavoritos = '';
  if (favoritos.length === 0) {
    mensajeFavoritos = 'Aún no tienes favoritos. Marca la estrella en Conjuntos.';
  }

  let mensajeHistorial = '';
  if (historial.length === 0) {
    mensajeHistorial = 'Todavía no registraste ningún uso.';
  }

  return (
    <main className="pagina">
      <h1>Favoritos e Historial</h1>

      <h2>Conjuntos favoritos</h2>
      <p className="vacio">{mensajeFavoritos}</p>
      <ul className="historial">
        {favoritos.map((c) => (
          <li key={c.id}>
            <span className="nombre">{c.nombre}</span>
            <span className="detalle">{c.estilo}</span>
            <button className="btn btn-suave" onClick={() => alternarFavorito(c.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>

      <h2>Historial de uso</h2>
      <form className="formulario" onSubmit={registrarUso}>
        <label>
          ¿Qué conjunto usaste?
          <select value={idConjunto} onChange={(e) => setIdConjunto(e.target.value)} required>
            <option value="">Elige un conjunto</option>
            {disponibles.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </label>
        <label>
          Fecha
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
        </label>
        <button className="btn" type="submit">Registrar uso</button>
      </form>

      <p className="vacio">{mensajeHistorial}</p>
      <ul className="historial">
        {historial.map((h) => (
          <li key={h.id}>
            <span className="fecha">{h.fecha}</span>
            <span className="nombre">{h.nombre}</span>
            <span className="detalle">{h.estilo}</span>
            <button className="btn btn-peligro" onClick={() => eliminarRegistro(h.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}